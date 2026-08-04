import type { Metadata } from 'next'
import Link from 'next/link'
import { SiteHeader } from '@/components/SiteHeader'
import { projectPaths } from '@/data/projectPaths'

export const metadata: Metadata = {
  title: 'Prüfungsvorbereitung Teil 2 – Das Abschlussprojekt, die Präsentation und das Fachgespräch',
  description: 'Lernpfade zum Abschlussprojekt für die vier Fachrichtungen der Fachinformatik.',
}

export default function ProjectPathsPage() {
  return <><SiteHeader /><main>
    <section className="course-hero"><div className="container"><nav className="breadcrumbs"><Link href="/">Startseite</Link><span>/</span><span>Prüfungsvorbereitung</span></nav><span className="section-kicker">Prüfungsvorbereitung Teil 2</span><h1>Das Abschlussprojekt, die Präsentation und das Fachgespräch</h1><div className="course-facts"><span><strong>4</strong> Fachrichtungen</span><span><strong>6</strong> Kapitel je Lernpfad</span></div></div></section>
    <section className="course-outline"><div className="container project-path-section"><div className="section-heading"><span className="section-kicker">Fachrichtung wählen</span><h2>Welchen Lernpfad möchtest du öffnen?</h2></div><div className="project-path-grid">{projectPaths.map((path, index) => <Link href={`/lernpfade/abschlussprojekt/${path.slug}`} key={path.slug}><span>{String(index + 1).padStart(2, '0')}</span><h2>{path.title}</h2><strong>Lernpfad öffnen →</strong></Link>)}</div></div></section>
  </main></>
}
