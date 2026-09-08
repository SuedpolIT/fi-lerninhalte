import type { Metadata } from 'next'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { SiteHeader } from '@/components/SiteHeader'
import { partTwoTitle, systemIntegrationPartTwoChapters, systemIntegrationPartTwoSections, writtenExamPaths } from '@/data/examPreparationPaths'

type Props = { params: Promise<{ richtung: string }> }

export function generateStaticParams() {
  return writtenExamPaths.map((path) => ({ richtung: path.slug }))
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { richtung } = await params
  const path = writtenExamPaths.find((item) => item.slug === richtung)
  return { title: path ? `${partTwoTitle} – ${path.title}` : 'Lernpfad nicht gefunden' }
}

export default async function ExamPreparationPartTwoPathPage({ params }: Props) {
  const { richtung } = await params
  const path = writtenExamPaths.find((item) => item.slug === richtung)
  if (!path) notFound()

  return <><SiteHeader /><main>
    <section className="course-hero"><div className="container"><nav className="breadcrumbs"><Link href="/">Startseite</Link><span>/</span><Link href="/lernpfade/pruefungsvorbereitung-teil-2">Schriftliche Abschlussprüfung Teil 2</Link><span>/</span><span>{path.title}</span></nav><span className="section-kicker">{partTwoTitle}</span><h1>{path.title}</h1>{richtung === 'systemintegration' && <div className="course-facts"><span><strong>3</strong> Prüfungsbereiche</span><span><strong>13</strong> Kapitel</span><span><strong>240</strong> Minuten</span></div>}</div></section>
    {richtung === 'systemintegration' && <section className="course-outline"><div className="container project-path-section"><div className="section-heading"><span className="section-kicker">Kapitel und Inhalte</span><h2>Prüfungsgebiete der Fachrichtung Systemintegration</h2></div><div className="exam-section-list system-integration-exam-sections">{systemIntegrationPartTwoSections.map((section, sectionIndex) => <section className="exam-section" id={section.slug} key={section.slug}><header><div><span>Prüfungsbereich {String(sectionIndex + 1).padStart(2, '0')}</span><h2>{section.title}</h2></div><p>{section.durationMinutes} Minuten · {section.weight} % der Gesamtprüfung</p></header><div className="project-chapter-list">{section.chapters.map((chapter) => <article key={chapter.slug}><span>{systemIntegrationPartTwoChapters.find((item) => item.slug === chapter.slug)?.number}</span><div><h2><Link href={`/lernpfade/pruefungsvorbereitung-teil-2/systemintegration/${chapter.slug}`}>{chapter.title}</Link></h2></div></article>)}</div></section>)}</div></div></section>}
  </main></>
}
