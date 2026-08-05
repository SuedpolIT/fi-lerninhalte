import type { Metadata } from 'next'
import Link from 'next/link'
import { SiteHeader } from '@/components/SiteHeader'
import { partOneChapters, partOneExamTitle, partOneTitle } from '@/data/examPreparationPaths'

export const metadata: Metadata = { title: `${partOneTitle} | Lernraum Fachinformatik` }

export default function ExamPreparationPartOnePage() {
  return <><SiteHeader /><main>
    <section className="course-hero"><div className="container"><nav className="breadcrumbs"><Link href="/">Startseite</Link><span>/</span><span>Prüfungsvorbereitung</span><span>/</span><span>Teil 1</span></nav><span className="section-kicker">{partOneTitle}</span><h1>{partOneExamTitle}</h1><div className="course-facts"><span><strong>90</strong> Minuten</span><span><strong>20 %</strong> Gewichtung</span><span><strong>5</strong> Kapitel</span></div></div></section>
    <section className="course-outline"><div className="container project-path-section"><div className="section-heading"><span className="section-kicker">Kapitel und Inhalte</span><h2>Prüfungsgebiete des ersten Teils</h2></div><div className="project-chapter-list">{partOneChapters.map((chapter, index) => <article id={chapter.slug} key={chapter.slug}><span>{String(index + 1).padStart(2, '0')}</span><div><small>Kapitel {String(index + 1).padStart(2, '0')}</small><h2><Link href={`/lernpfade/pruefungsvorbereitung-teil-1/${chapter.slug}`}>{chapter.title}</Link></h2></div></article>)}</div></div></section>
  </main></>
}
