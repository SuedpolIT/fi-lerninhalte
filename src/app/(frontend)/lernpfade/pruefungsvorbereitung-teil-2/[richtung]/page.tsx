import type { Metadata } from 'next'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { SiteHeader } from '@/components/SiteHeader'
import { partTwoTitle, writtenExamPaths } from '@/data/examPreparationPaths'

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
    <section className="course-hero"><div className="container"><nav className="breadcrumbs"><Link href="/">Startseite</Link><span>/</span><Link href="/lernpfade/pruefungsvorbereitung-teil-2">Schriftliche Abschlussprüfung Teil 2</Link><span>/</span><span>{path.title}</span></nav><span className="section-kicker">{partTwoTitle}</span><h1>{path.title}</h1></div></section>
  </main></>
}
