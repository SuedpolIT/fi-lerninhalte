'use client'

import { FormEvent, useMemo, useState } from 'react'

type Props = { version: 4 | 6; compact?: boolean }
type Range = { label: string; first: string; last: string; broadcast?: string }
const MAX_ROWS = 64

function ipv4ToNumber(value: string) {
  const parts = value.trim().split('.')
  if (parts.length !== 4 || parts.some((part) => !/^\d+$/.test(part) || Number(part) > 255)) throw new Error('Bitte eine gültige IPv4-Adresse eingeben.')
  return parts.reduce((result, part) => (result << 8n) | BigInt(part), 0n)
}
function numberToIpv4(value: bigint) { return [24n, 16n, 8n, 0n].map((shift) => Number((value >> shift) & 255n)).join('.') }

function ipv6ToBigInt(value: string) {
  const address = value.trim().toLowerCase().split('%')[0]
  if (!address || (address.match(/::/g)?.length ?? 0) > 1) throw new Error('Bitte eine gültige IPv6-Adresse eingeben.')
  const [leftText, rightText] = address.split('::'); const left = leftText ? leftText.split(':') : []; const right = rightText ? rightText.split(':') : []
  if ([...left, ...right].some((part) => !/^[0-9a-f]{1,4}$/.test(part))) throw new Error('Bitte eine gültige IPv6-Adresse eingeben.')
  const missing = 8 - left.length - right.length
  if ((address.includes('::') && missing < 1) || (!address.includes('::') && missing !== 0)) throw new Error('Eine IPv6-Adresse muss acht Hextets ergeben.')
  return [...left, ...Array(missing).fill('0'), ...right].reduce((result, part) => (result << 16n) | BigInt(`0x${part}`), 0n)
}
function bigIntToIpv6(value: bigint) {
  const parts = Array.from({ length: 8 }, (_, index) => Number((value >> BigInt((7 - index) * 16)) & 0xffffn).toString(16))
  let bestStart = -1; let bestLength = 0
  for (let start = 0; start < 8;) { if (parts[start] !== '0') { start++; continue }; let end = start; while (end < 8 && parts[end] === '0') end++; if (end - start > bestLength) { bestStart = start; bestLength = end - start }; start = end }
  if (bestLength < 2) return parts.join(':')
  return `${parts.slice(0, bestStart).join(':')}::${parts.slice(bestStart + bestLength).join(':')}` || '::'
}
function prefixMask(bits: number, prefix: number) { return prefix === 0 ? 0n : ((1n << BigInt(prefix)) - 1n) << BigInt(bits - prefix) }
function parseInput(raw: string, version: 4 | 6) {
  const [address, prefixText] = raw.trim().split('/'); const bits = version === 4 ? 32 : 128; const prefix = prefixText === undefined ? (version === 4 ? 24 : 64) : Number(prefixText)
  if (!Number.isInteger(prefix) || prefix < 0 || prefix > bits) throw new Error(`Die Präfixlänge muss zwischen 0 und ${bits} liegen.`)
  return { address, prefix }
}

export function SubnetCalculator({ version, compact = false }: Props) {
  const defaults = version === 4 ? { address: '192.168.10.34/24', target: 27 } : { address: '2001:db8:1234:ab00::/56', target: 64 }
  const [address, setAddress] = useState(defaults.address); const [targetPrefix, setTargetPrefix] = useState(defaults.target); const [request, setRequest] = useState(defaults)
  const result = useMemo(() => {
    try {
      const bits = version === 4 ? 32 : 128; const parsed = parseInput(request.address, version)
      if (!Number.isInteger(request.target) || request.target < parsed.prefix || request.target > bits) throw new Error(`Das neue Präfix muss zwischen /${parsed.prefix} und /${bits} liegen.`)
      const numeric = version === 4 ? ipv4ToNumber(parsed.address) : ipv6ToBigInt(parsed.address); const mask = prefixMask(bits, parsed.prefix); const network = numeric & mask; const last = network | ((1n << BigInt(bits - parsed.prefix)) - 1n)
      const subnetCount = 1n << BigInt(request.target - parsed.prefix); const step = 1n << BigInt(bits - request.target); const shown = Number(subnetCount > BigInt(MAX_ROWS) ? BigInt(MAX_ROWS) : subnetCount); const format = version === 4 ? numberToIpv4 : bigIntToIpv6
      const ranges: Range[] = Array.from({ length: shown }, (_, index) => { const subnet = network + BigInt(index) * step; const subnetLast = subnet + step - 1n; const usable = version === 4 && request.target < 31; return { label: `${format(subnet)}/${request.target}`, first: format(usable ? subnet + 1n : subnet), last: format(usable ? subnetLast - 1n : subnetLast), broadcast: version === 4 ? (request.target < 31 ? format(subnetLast) : 'nicht verwendet') : undefined } })
      const addressCount = 1n << BigInt(bits - parsed.prefix); const usableCount = version === 4 && parsed.prefix < 31 ? addressCount - 2n : addressCount
      return { ok: true as const, error: '', parsed, network: format(network), last: format(last), mask: version === 4 ? numberToIpv4(mask) : '', wildcard: version === 4 ? numberToIpv4(((1n << 32n) - 1n) ^ mask) : '', usableCount, subnetCount, ranges }
    } catch (error) { return { ok: false as const, error: error instanceof Error ? error.message : 'Die Eingabe konnte nicht berechnet werden.', ranges: [] as Range[] } }
  }, [request, version])
  function calculate(event: FormEvent) { event.preventDefault(); setRequest({ address, target: targetPrefix }) }

  return <section className={`subnet-calculator subnet-calculator-v${version}${compact ? ' subnet-calculator-compact' : ''}`} aria-labelledby={`subnet-calculator-v${version}`}>
    <div className="subnet-calculator-heading"><div><span className="section-kicker">Interaktives Tool</span><h2 id={`subnet-calculator-v${version}`}>IPv{version}-Subnetting-Calculator</h2></div><span className="subnet-version">IPv{version}</span></div>
    <p>{version === 4 ? 'Berechnet Netzadresse, Subnetzmaske, Hostbereich und Broadcast sowie die daraus entstehenden Teilnetze.' : 'Berechnet den vollständigen Präfixbereich und teilt ein zugewiesenes IPv6-Präfix in kleinere Netze auf.'}</p>
    <form className="subnet-form" onSubmit={calculate}><label><span>Adresse mit Präfix</span><input value={address} onChange={(event) => setAddress(event.target.value)} spellCheck={false} /></label><label><span>Neues Präfix für Teilnetze</span><div className="prefix-input"><span>/</span><input type="number" min="0" max={version === 4 ? 32 : 128} value={targetPrefix} onChange={(event) => setTargetPrefix(Number(event.target.value))} /></div></label><button type="submit">Berechnen</button></form>
    <p className="subnet-example">Beispiel: {defaults.address} in /{defaults.target}-Teilnetze aufteilen</p>
    {!result.ok ? <div className="subnet-error" role="alert">{result.error}</div> : <div className="subnet-results" aria-live="polite"><div className="subnet-summary"><div><span>Netzpräfix</span><strong>{result.network}/{result.parsed.prefix}</strong></div>{version === 4 ? <><div><span>Subnetzmaske</span><strong>{result.mask}</strong></div><div><span>Wildcard-Maske</span><strong>{result.wildcard}</strong></div><div><span>Nutzbare Adressen</span><strong>{result.usableCount.toLocaleString('de-DE')}</strong></div></> : <><div><span>Erste Adresse</span><strong>{result.network}</strong></div><div><span>Letzte Adresse</span><strong>{result.last}</strong></div><div><span>Adressen im Präfix</span><strong>2 hoch {128 - result.parsed.prefix}</strong></div></>}<div><span>Teilnetze /{request.target}</span><strong>{result.subnetCount.toLocaleString('de-DE')}</strong></div></div>
      <h3>Berechnete Teilnetzbereiche</h3><div className="subnet-table-wrap"><table><thead><tr><th>Teilnetz</th><th>Erste Adresse{version === 4 ? ' / Host' : ''}</th><th>Letzte Adresse{version === 4 ? ' / Host' : ''}</th>{version === 4 && <th>Broadcast</th>}</tr></thead><tbody>{result.ranges.map((range) => <tr key={range.label}><th>{range.label}</th><td>{range.first}</td><td>{range.last}</td>{version === 4 && <td>{range.broadcast}</td>}</tr>)}</tbody></table></div>{result.subnetCount > BigInt(MAX_ROWS) && <p className="subnet-limit">Es werden die ersten {MAX_ROWS} von {result.subnetCount.toLocaleString('de-DE')} Teilnetzen angezeigt.</p>}{version === 6 && <p className="subnet-hint">IPv6 besitzt keine Broadcastadresse. Bei üblichen Endgerätenetzen ist /64 der Regelfall.</p>}</div>}
  </section>
}
