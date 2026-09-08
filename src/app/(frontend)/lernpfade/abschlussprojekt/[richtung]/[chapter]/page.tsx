import type { Metadata } from 'next'
import Link from 'next/link'
import Image from 'next/image'
import { notFound } from 'next/navigation'
import { Brand } from '@/components/Brand'
import { LessonCompleteNext } from '@/components/LessonCompleteNext'
import { LessonDownload } from '@/components/LessonDownload'
import { LessonProgressControl } from '@/components/LessonProgressControl'
import { ProjectDownloads } from '@/components/ProjectDownloads'
import { SiteHeader } from '@/components/SiteHeader'
import { projectChapters, projectPaths } from '@/data/projectPaths'
import { projectSystemIntegrationContent } from '@/data/projectSystemIntegrationContent'
import { projectSpecializedContent } from '@/data/projectSpecializedContent'

type Props = { params: Promise<{ richtung: string; chapter: string }> }

export function generateStaticParams() {
  return projectPaths.flatMap((path) => projectChapters.map((chapter) => ({ richtung: path.slug, chapter: chapter.slug })))
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { richtung, chapter } = await params
  const path = projectPaths.find((item) => item.slug === richtung)
  const item = projectChapters.find((entry) => entry.slug === chapter)
  return { title: path && item ? `${item.title} | Abschlussprojekt ${path.title}` : 'Lernseite nicht gefunden' }
}

export default async function ProjectChapterPage({ params }: Props) {
  const { richtung, chapter: slug } = await params
  const path = projectPaths.find((item) => item.slug === richtung)
  const index = projectChapters.findIndex((item) => item.slug === slug)
  const chapter = projectChapters[index]
  const content = richtung === 'systemintegration' ? projectSystemIntegrationContent[slug] : projectSpecializedContent[richtung]?.[slug]
  if (!path || !chapter || !content) notFound()
  const learningPath = `abschlussprojekt-${richtung}` as 'abschlussprojekt-systemintegration' | 'abschlussprojekt-anwendungsentwicklung' | 'abschlussprojekt-daten-und-prozessanalyse' | 'abschlussprojekt-digitale-vernetzung'
  const previous = projectChapters[index - 1]
  const next = projectChapters[index + 1]
  const available = new Set(['praktikum', 'projektantrag', 'projektdurchfuehrung', 'abschlussdokumentation', 'abschlusspraesentation', 'fachgespraech'])

  return <><SiteHeader /><main className="lesson-layout container">
    <aside className="lesson-sidebar project-lesson-sidebar"><Link className="sidebar-back" href={`/lernpfade/abschlussprojekt/${richtung}`}>← {path.title}</Link><nav aria-label="Kapitelnavigation">{projectChapters.map((item, itemIndex) => available.has(item.slug) ? <Link className={item.slug === slug ? 'is-active' : undefined} href={`/lernpfade/abschlussprojekt/${richtung}/${item.slug}`} key={item.slug}>{String(itemIndex + 1).padStart(2, '0')} · {item.title}</Link> : <span key={item.slug}>{String(itemIndex + 1).padStart(2, '0')} · {item.title}</span>)}</nav></aside>
    <article className="lesson-content"><nav className="breadcrumbs"><Link href="/">Startseite</Link><span>/</span><Link href="/lernpfade/abschlussprojekt">Abschlussprojekt</Link><span>/</span><Link href={`/lernpfade/abschlussprojekt/${richtung}`}>{path.title}</Link><span>/</span><span>Kapitel {String(index + 1).padStart(2, '0')}</span></nav><span className="section-kicker">Abschlussprojekt · Kapitel {String(index + 1).padStart(2, '0')}</span><h1>{chapter.title}</h1><LessonProgressControl learningPath={learningPath} slug={chapter.slug} title={chapter.title} />
      <div className="reviewed-content"><div className="reviewed-status"><strong>Fachlich geprüft</strong><span>Stand: {content.reviewedOn}</span></div><p className="lesson-lead">{content.intro}</p>
        {content.sections.map((section) => <section className="content-section" key={section.heading}><h2>{section.heading}</h2>{section.paragraphs?.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}{section.image && <figure className="lesson-figure lesson-diagram"><a className="lesson-image-link" href={section.image.src} target="_blank" rel="noreferrer"><Image src={section.image.src} alt={section.image.alt} width={1200} height={660} sizes="(max-width: 900px) 100vw, 820px" unoptimized /></a><figcaption>{section.image.caption}<a className="lesson-image-enlarge" href={section.image.src} target="_blank" rel="noreferrer">Originalgröße öffnen ↗</a></figcaption></figure>}{section.bullets && <ul>{section.bullets.map((bullet) => <li key={bullet}>{bullet}</li>)}</ul>}{section.timeline && <div className="content-timeline">{section.timeline.map((entry) => <div key={entry.label}><strong>{entry.label}</strong><p>{entry.text}</p></div>)}</div>}{section.table && <div className="lesson-table-wrap"><table><thead><tr>{section.table.headers.map((header) => <th key={header}>{header}</th>)}</tr></thead><tbody>{section.table.rows.map((row, rowIndex) => <tr key={rowIndex}>{row.map((cell, cellIndex) => <td key={cellIndex}>{cell}</td>)}</tr>)}</tbody></table></div>}</section>)}
        {richtung === 'systemintegration' && slug === 'projektantrag' && <section className="content-section related-learning-links"><h2>Typische Fehler vor der Abgabe prüfen</h2><p>Die zusätzliche Lernseite bündelt wiederkehrende Ablehnungsgründe, zeigt bessere Formulierungen und endet mit einer kompakten Prüfliste.</p><ul><li><Link href={`/lernpfade/abschlussprojekt/${richtung}/projektantrag/typische-fehler`}><span>Typische Fehler und wie man sie vermeidet</span><strong aria-hidden="true">→</strong></Link></li></ul></section>}
        <section className="content-sources"><h2>Quellen zur fachlichen Prüfung</h2><ul>{content.sources.map((source) => <li key={source.url}><a href={source.url} target="_blank" rel="noreferrer">{source.label}</a></li>)}</ul></section>
      </div>
      {richtung === 'systemintegration' && ['projektantrag', 'projektdurchfuehrung', 'abschlussdokumentation', 'abschlusspraesentation', 'fachgespraech'].includes(slug) && <ProjectDownloads lessonHref={`/lernpfade/abschlussprojekt/${richtung}/${slug}`} variant={slug as 'projektantrag' | 'projektdurchfuehrung' | 'abschlussdokumentation' | 'abschlusspraesentation' | 'fachgespraech'} />}
      <LessonDownload downloadHref={`/api/lernpfade/abschlussprojekt/${richtung}/${chapter.slug}/pdf`} lessonHref={`/lernpfade/abschlussprojekt/${richtung}/${chapter.slug}`} />
      <nav className="lesson-pagination" aria-label="Seitennavigation">{previous ? <Link href={available.has(previous.slug) ? `/lernpfade/abschlussprojekt/${richtung}/${previous.slug}` : `/lernpfade/abschlussprojekt/${richtung}#${previous.slug}`}><small>Zurück</small><span>{previous.title}</span></Link> : <Link href={`/lernpfade/abschlussprojekt/${richtung}`}><small>Zurück</small><span>Kapitelübersicht</span></Link>}{next ? <LessonCompleteNext learningPath={learningPath} slug={chapter.slug} nextHref={available.has(next.slug) ? `/lernpfade/abschlussprojekt/${richtung}/${next.slug}` : `/lernpfade/abschlussprojekt/${richtung}#${next.slug}`} nextTitle={next.title} /> : <Link href={`/lernpfade/abschlussprojekt/${richtung}`}><small>Zur Übersicht</small><span>Alle Kapitel</span></Link>}</nav>
    </article>
  </main><footer><div className="container footer-inner"><Brand href="/" light /><p>Abschlussprojekt · {path.title}</p><Link href={`/lernpfade/abschlussprojekt/${richtung}`}>Alle Kapitel</Link></div></footer></>
}
