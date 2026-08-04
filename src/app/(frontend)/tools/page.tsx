import type { Metadata } from 'next'
import Link from 'next/link'
import { SiteHeader } from '@/components/SiteHeader'

export const metadata: Metadata = { title: 'Tools | Lernraum Fachinformatik', description: 'Interaktive Werkzeuge für die Lerninhalte.' }

export default function ToolsPage() {
  return <><SiteHeader /><main>
    <section className="tools-hero"><div className="container"><nav className="breadcrumbs"><Link href="/">Startseite</Link><span>/</span><span>Tools</span></nav><span className="section-kicker">Praktische Helfer</span><h1>Tools</h1><p>Wähle den passenden Rechner für IPv4- oder IPv6-Netze.</p></div></section>
    <div className="container tool-selection-grid">
      <Link href="/tools/ipv4-subnetting"><span>IPv4</span><h2>IPv4-Subnetzrechner</h2><p>Netzadresse, Broadcastadresse, Hostbereich, Subnetzmaske und Teilnetze berechnen.</p><strong>IPv4-Rechner öffnen →</strong></Link>
      <Link href="/tools/ipv6-subnetting"><span>IPv6</span><h2>IPv6-Subnetzrechner</h2><p>IPv6-Präfixe normalisieren, Subnetzbereiche bilden und Adressgrenzen nachvollziehen.</p><strong>IPv6-Rechner öffnen →</strong></Link>
      <Link href="/tools/pruefungsrechner"><span>Abschlussprüfung</span><h2>Prüfungsrechner</h2><p>Gesamtergebnis, Abschlussnote und die Bestehensregeln der gestreckten Abschlussprüfung prüfen.</p><strong>Prüfungsrechner öffnen →</strong></Link>
    </div>
  </main></>
}
