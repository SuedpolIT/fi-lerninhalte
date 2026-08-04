'use client'

import { useMemo, useState } from 'react'

type Profession = 'fisi' | 'fiae' | 'fidp' | 'fidv'
type ScoreKey = 'part1' | 'written1' | 'written2' | 'wiso' | 'documentation' | 'presentation'
type Scores = Record<ScoreKey, string>
type OralArea = 'none' | 'written1' | 'written2' | 'wiso'

const professions: Record<Profession, { label: string; written1: string; written2: string; project: string }> = {
  fisi: { label: 'Systemintegration', written1: 'Konzeption und Administration von IT-Systemen', written2: 'Analyse und Entwicklung von Netzwerken', project: 'Projekt der Systemintegration' },
  fiae: { label: 'Anwendungsentwicklung', written1: 'Planen eines Softwareproduktes', written2: 'Entwicklung und Umsetzung von Algorithmen', project: 'Softwareprojekt' },
  fidp: { label: 'Daten- und Prozessanalyse', written1: 'Durchführen einer Prozessanalyse', written2: 'Sicherstellen der Datenqualität', project: 'Projekt der Datenanalyse' },
  fidv: { label: 'Digitale Vernetzung', written1: 'Diagnose und Störungsbeseitigung in vernetzten Systemen', written2: 'Betrieb und Erweiterung von vernetzten Systemen', project: 'Projekt der digitalen Vernetzung' },
}

const initialScores: Scores = { part1: '', written1: '', written2: '', wiso: '', documentation: '', presentation: '' }

function grade(points: number) {
  if (points >= 92) return 'sehr gut (1)'
  if (points >= 81) return 'gut (2)'
  if (points >= 67) return 'befriedigend (3)'
  if (points >= 50) return 'ausreichend (4)'
  if (points >= 30) return 'mangelhaft (5)'
  return 'ungenügend (6)'
}

function validScore(value: string) {
  const number = Number(value)
  return value.trim() !== '' && Number.isFinite(number) && number >= 0 && number <= 100
}

export function ExamCalculator() {
  const [profession, setProfession] = useState<Profession>('fisi')
  const [scores, setScores] = useState<Scores>(initialScores)
  const [oralArea, setOralArea] = useState<OralArea>('none')
  const [oralScore, setOralScore] = useState('')
  const labels = professions[profession]

  const result = useMemo(() => {
    if (!Object.values(scores).every(validScore)) return null
    if (oralArea !== 'none' && !validScore(oralScore)) return null
    const values = Object.fromEntries(Object.entries(scores).map(([key, value]) => [key, Number(value)])) as Record<ScoreKey, number>
    const written = { written1: values.written1, written2: values.written2, wiso: values.wiso }
    if (oralArea !== 'none') written[oralArea] = (written[oralArea] * 2 + Number(oralScore)) / 3
    const project = (values.documentation + values.presentation) / 2
    const total = values.part1 * .2 + project * .5 + written.written1 * .1 + written.written2 * .1 + written.wiso * .1
    const part2 = project * .625 + written.written1 * .125 + written.written2 * .125 + written.wiso * .125
    const areas = [project, written.written1, written.written2, written.wiso]
    const checks = {
      total: total >= 50,
      part2: part2 >= 50,
      threeAreas: areas.filter((score) => score >= 50).length >= 3,
      noFail: areas.every((score) => score >= 30),
    }
    return { total, part2, project, written, passed: Object.values(checks).every(Boolean), checks }
  }, [oralArea, oralScore, scores])

  function setScore(key: ScoreKey, value: string) {
    setScores((current) => ({ ...current, [key]: value }))
  }

  const fields: Array<{ key: ScoreKey; label: string; weight: string }> = [
    { key: 'part1', label: 'Einrichten eines IT-gestützten Arbeitsplatzes', weight: '20 %' },
    { key: 'written1', label: labels.written1, weight: '10 %' },
    { key: 'written2', label: labels.written2, weight: '10 %' },
    { key: 'wiso', label: 'Wirtschafts- und Sozialkunde', weight: '10 %' },
    { key: 'documentation', label: `Dokumentation – ${labels.project}`, weight: '25 %' },
    { key: 'presentation', label: 'Präsentation und Fachgespräch', weight: '25 %' },
  ]

  return <section className="exam-calculator" aria-labelledby="exam-calculator-heading">
    <div className="exam-calculator-heading"><div><span className="section-kicker">Gestreckte Abschlussprüfung</span><h2 id="exam-calculator-heading">Ergebnis berechnen</h2></div><span className="exam-regulation">FIAusbV 2020</span></div>
    <label className="exam-profession">Fachrichtung<select value={profession} onChange={(event) => setProfession(event.target.value as Profession)}>{Object.entries(professions).map(([value, item]) => <option value={value} key={value}>{item.label}</option>)}</select></label>
    <div className="exam-field-grid">{fields.map((field) => <label key={field.key}><span><strong>{field.label}</strong><small>Gewichtung: {field.weight}</small></span><span className="exam-score-input"><input type="number" min="0" max="100" step="1" inputMode="decimal" value={scores[field.key]} onChange={(event) => setScore(field.key, event.target.value)} aria-label={`${field.label} in Punkten`} /><b>Punkte</b></span></label>)}</div>
    <div className="exam-oral"><div><strong>Mündliche Ergänzungsprüfung</strong><p>Optional für einen schriftlichen Prüfungsbereich. Schriftliches Ergebnis und Ergänzungsprüfung werden im Verhältnis 2:1 gewichtet.</p></div><label>Prüfungsbereich<select value={oralArea} onChange={(event) => setOralArea(event.target.value as OralArea)}><option value="none">Keine</option><option value="written1">{labels.written1}</option><option value="written2">{labels.written2}</option><option value="wiso">Wirtschafts- und Sozialkunde</option></select></label>{oralArea !== 'none' && <label>Ergebnis der Ergänzungsprüfung<span className="exam-score-input"><input type="number" min="0" max="100" step="1" inputMode="decimal" value={oralScore} onChange={(event) => setOralScore(event.target.value)} /><b>Punkte</b></span></label>}</div>
    {!result ? <div className="exam-empty">Trage für alle sechs Prüfungsleistungen Werte zwischen 0 und 100 Punkten ein.</div> : <div className={`exam-result ${result.passed ? 'is-passed' : 'is-failed'}`} aria-live="polite"><div className="exam-result-main"><span>Voraussichtliches Gesamtergebnis</span><strong>{result.total.toFixed(1)} Punkte</strong><b>{grade(result.total)}</b><em>{result.passed ? 'Bestanden' : 'Nicht bestanden'}</em></div><div className="exam-result-details"><div><span>Ergebnis Teil 2</span><strong>{result.part2.toFixed(1)} Punkte</strong></div><div><span>Projektbereich</span><strong>{result.project.toFixed(1)} Punkte</strong></div></div><ul><li className={result.checks.total ? 'ok' : 'fail'}>Gesamtergebnis mindestens 50 Punkte</li><li className={result.checks.part2 ? 'ok' : 'fail'}>Teil 2 mindestens 50 Punkte</li><li className={result.checks.threeAreas ? 'ok' : 'fail'}>Mindestens drei Bereiche aus Teil 2 mit mindestens 50 Punkten</li><li className={result.checks.noFail ? 'ok' : 'fail'}>Kein Bereich aus Teil 2 unter 30 Punkten</li></ul></div>}
    <p className="exam-disclaimer">Der Rechner dient zur Orientierung. Maßgeblich ist ausschließlich die Ergebnisfeststellung des zuständigen Prüfungsausschusses beziehungsweise der IHK.</p>
  </section>
}
