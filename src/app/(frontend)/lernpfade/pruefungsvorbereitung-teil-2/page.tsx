import type { Metadata } from 'next'
import Link from 'next/link'
import { SiteHeader } from '@/components/SiteHeader'
import { partTwoTitle, writtenExamPaths } from '@/data/examPreparationPaths'

export const metadata: Metadata = { title: `${partTwoTitle} | Lernraum Fachinformatik` }

export default function ExamPreparationPartTwoPage() {
  return <><SiteHeader /><main>
    <section className="course-hero"><div className="container"><nav className="breadcrumbs"><Link href="/">Startseite</Link><span>/</span><span>Prüfungsvorbereitung</span><span>/</span><span>Teil 2</span></nav><span className="section-kicker">Schriftliche Abschlussprüfung</span><h1>Prüfungsvorbereitung Teil 2</h1><div className="course-facts"><span><strong>4</strong> Fachrichtungen</span></div></div></section>
    <section className="course-outline"><div className="container project-path-section"><div className="section-heading"><span className="section-kicker">Fachrichtung wählen</span><h2>Welchen Lernpfad möchtest du öffnen?</h2></div><div className="project-path-grid">{writtenExamPaths.map((path, index) => <Link href={`/lernpfade/pruefungsvorbereitung-teil-2/${path.slug}`} key={path.slug}><span>{String(index + 1).padStart(2, '0')}</span><h2>{path.title}</h2><strong>Lernpfad öffnen →</strong></Link>)}</div></div></section>
  </main></>
}
