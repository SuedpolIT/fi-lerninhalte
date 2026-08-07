import type { Metadata } from 'next'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { Brand } from '@/components/Brand'
import { SiteHeader } from '@/components/SiteHeader'
import { partTwoTitle, systemIntegrationPartTwoChapters } from '@/data/examPreparationPaths'

type Props = { params: Promise<{ chapter: string }> }

export function generateStaticParams() {
  return systemIntegrationPartTwoChapters.map((chapter) => ({ chapter: chapter.slug }))
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { chapter: slug } = await params
  const chapter = systemIntegrationPartTwoChapters.find((item) => item.slug === slug)
  return { title: chapter ? `${chapter.title} | Abschlussprüfung Teil 2 Systemintegration` : 'Kapitel nicht gefunden' }
}

export default async function SystemIntegrationPartTwoChapterPage({ params }: Props) {
  const { chapter: slug } = await params
  const index = systemIntegrationPartTwoChapters.findIndex((item) => item.slug === slug)
  const chapter = systemIntegrationPartTwoChapters[index]
  if (!chapter) notFound()
  const previous = systemIntegrationPartTwoChapters[index - 1]
  const next = systemIntegrationPartTwoChapters[index + 1]

  return <><SiteHeader /><main className="lesson-layout container">
    <aside className="lesson-sidebar"><Link className="sidebar-back" href="/lernpfade/pruefungsvorbereitung-teil-2/systemintegration">← Systemintegration</Link><nav aria-label="Kapitelnavigation">{systemIntegrationPartTwoChapters.map((item) => <Link className={item.slug === slug ? 'is-active' : undefined} href={`/lernpfade/pruefungsvorbereitung-teil-2/systemintegration/${item.slug}`} key={item.slug}>{item.number} · {item.title}</Link>)}</nav></aside>
    <article className="lesson-content"><nav className="breadcrumbs"><Link href="/">Startseite</Link><span>/</span><Link href="/lernpfade/pruefungsvorbereitung-teil-2">Prüfungsvorbereitung Teil 2</Link><span>/</span><Link href="/lernpfade/pruefungsvorbereitung-teil-2/systemintegration">Systemintegration</Link><span>/</span><span>Kapitel {chapter.number}</span></nav><span className="section-kicker">{partTwoTitle} · Kapitel {chapter.number}</span><h1>{chapter.title}</h1>
      <div className="reviewed-content"><div className="reviewed-status"><strong>Kapitel nach ZPA-Prüfungskatalog</strong><span>{chapter.sectionTitle}</span></div><p className="lesson-lead">Die fachliche Ausarbeitung dieses Kapitels erfolgt im nächsten Schritt auf Grundlage der im ZPA-Prüfungskatalog zugeordneten Themenkreise.</p></div>
      <nav className="lesson-pagination" aria-label="Seitennavigation">{previous ? <Link href={`/lernpfade/pruefungsvorbereitung-teil-2/systemintegration/${previous.slug}`}><small>Zurück</small><span>{previous.title}</span></Link> : <Link href="/lernpfade/pruefungsvorbereitung-teil-2/systemintegration"><small>Zurück</small><span>Kapitelübersicht</span></Link>}{next ? <Link href={`/lernpfade/pruefungsvorbereitung-teil-2/systemintegration/${next.slug}`}><small>Weiter</small><span>{next.title}</span></Link> : <Link href="/lernpfade/pruefungsvorbereitung-teil-2/systemintegration"><small>Zur Übersicht</small><span>Alle Kapitel</span></Link>}</nav>
    </article>
  </main><footer><div className="container footer-inner"><Brand href="/" light /><p>Schriftliche Abschlussprüfung Teil 2 · Systemintegration</p><Link href="/lernpfade/pruefungsvorbereitung-teil-2/systemintegration">Alle Kapitel</Link></div></footer></>
}
