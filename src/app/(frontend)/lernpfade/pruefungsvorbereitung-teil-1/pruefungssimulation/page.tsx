import Link from 'next/link'
import { Brand } from '@/components/Brand'
import { SiteHeader } from '@/components/SiteHeader'
import { partOneExamTitle, partOneTitle } from '@/data/examPreparationPaths'

export const metadata = { title: 'Prüfungssimulationen | Abschlussprüfung Teil 1' }

export default function PartOneSimulationPage() {
  return <><SiteHeader /><main><section className="course-hero"><div className="container"><nav className="breadcrumbs"><Link href="/">Startseite</Link><span>/</span><Link href="/lernpfade/pruefungsvorbereitung-teil-1">Prüfungsvorbereitung Teil 1</Link><span>/</span><span>Prüfungssimulationen</span></nav><span className="section-kicker">{partOneTitle}</span><h1>Prüfungssimulationen</h1><p>Eigenständige Prüfungssätze im Rahmen der schriftlichen Abschlussprüfung Teil 1.</p></div></section><section className="course-outline"><div className="container project-path-section"><div className="section-heading"><span className="section-kicker">Verfügbare Simulationen</span><h2>{partOneExamTitle}</h2></div><div className="simulation-selection-grid"><Link href="/lernpfade/pruefungsvorbereitung-teil-1/pruefungssimulation/simulation-1"><span>Simulation 01</span><h2>Beratungshaus Elbwerk GmbH</h2><p>Vier Aufgaben mit Informationssammlung zu Bedarfsermittlung, Beschaffung, Sicherheit, Einrichtung, Einweisung und Dokumentation.</p><div><strong>90 Minuten</strong><strong>100 Punkte</strong><strong>50 % zum Bestehen</strong></div><b>Prüfungssimulation öffnen →</b></Link></div></div></section></main><footer><div className="container footer-inner"><Brand href="/" light /><p>{partOneExamTitle}</p><Link href="/lernpfade/pruefungsvorbereitung-teil-1">Alle Kapitel</Link></div></footer></>
}
