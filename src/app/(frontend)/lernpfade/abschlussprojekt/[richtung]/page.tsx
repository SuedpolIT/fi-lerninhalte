import type { Metadata } from 'next'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { SiteHeader } from '@/components/SiteHeader'
import { projectChapters, projectPaths } from '@/data/projectPaths'

type Props = { params: Promise<{ richtung: string }> }

export function generateStaticParams() {
  return projectPaths.map((path) => ({ richtung: path.slug }))
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { richtung } = await params
  const path = projectPaths.find((item) => item.slug === richtung)
  return { title: path ? `${path.title} – Abschlussprojekt, Präsentation und Fachgespräch` : 'Lernpfad nicht gefunden' }
}

export default async function ProjectPathPage({ params }: Props) {
  const { richtung } = await params
  const path = projectPaths.find((item) => item.slug === richtung)
  if (!path) notFound()

  return <><SiteHeader /><main>
    <section className="course-hero"><div className="container"><nav className="breadcrumbs"><Link href="/">Startseite</Link><span>/</span><Link href="/lernpfade/abschlussprojekt">Abschlussprojekt, Präsentation und Fachgespräch</Link><span>/</span><span>{path.title}</span></nav><span className="section-kicker">Prüfungsvorbereitung Teil 2</span><h1>{path.title}</h1><div className="course-facts"><span><strong>6</strong> Kapitel</span></div></div></section>
    <section className="course-outline"><div className="container project-path-section"><div className="section-heading"><span className="section-kicker">Kapitel und Inhalte</span><h2>Der Weg durch das Abschlussprojekt</h2></div><div className="project-chapter-list">{projectChapters.map((chapter, index) => <article id={chapter.slug} key={chapter.slug}><span>{String(index + 1).padStart(2, '0')}</span><div><h2>{path.slug === 'systemintegration' && ['praktikum', 'projektantrag', 'projektdurchfuehrung', 'abschlussdokumentation'].includes(chapter.slug) ? <Link href={`/lernpfade/abschlussprojekt/${path.slug}/${chapter.slug}`}>{chapter.title}</Link> : chapter.title}</h2></div></article>)}</div></div></section>
  </main></>
}
