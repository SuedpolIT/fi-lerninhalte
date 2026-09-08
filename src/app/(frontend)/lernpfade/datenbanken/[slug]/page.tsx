import Link from 'next/link'
import { notFound } from 'next/navigation'
import { SiteHeader } from '@/components/SiteHeader'
import { LessonProgressControl } from '@/components/LessonProgressControl'
import { LessonCompleteNext } from '@/components/LessonCompleteNext'
import { LessonDownload } from '@/components/LessonDownload'
import { databaseChapters, databaseLessons } from '@/data/databaseStructure'
import { databaseContent } from '@/data/databaseContent'

type Props = { params: Promise<{ slug: string }> }
export function generateStaticParams() { return databaseLessons.map((item) => ({ slug: item.slug })) }
export async function generateMetadata({ params }: Props) { const { slug } = await params; const item = databaseLessons.find((entry) => entry.slug === slug); return { title: item ? `${item.title} | Datenbanken` : 'Datenbanken' } }

export default async function DatabaseLessonPage({ params }: Props) {
  const { slug } = await params
  const index = databaseLessons.findIndex((entry) => entry.slug === slug)
  if (index < 0) notFound()
  const item = databaseLessons[index], previous = databaseLessons[index - 1], next = databaseLessons[index + 1], content = databaseContent[item.slug]
  return <><SiteHeader /><main className="lesson-layout container"><aside className="lesson-sidebar"><Link className="sidebar-back" href="/lernpfade/datenbanken">← Datenbanken</Link><nav aria-label="Kapitelnavigation">{databaseChapters.map((chapter) => <Link href={`/lernpfade/datenbanken/kapitel/${chapter.slug}`} key={chapter.slug}>{String(chapter.order).padStart(2, '0')} · {chapter.title}</Link>)}</nav></aside><article className="lesson-content"><nav className="breadcrumbs"><Link href="/">Startseite</Link><span>/</span><Link href="/lernpfade/datenbanken">Datenbanken</Link><span>/</span><span>{item.chapter.title}</span></nav><span className="section-kicker">Kapitel {String(item.chapter.order).padStart(2, '0')}</span><h1>{item.title}</h1><LessonProgressControl learningPath="datenbanken" slug={item.slug} title={item.title} />
    <div className="reviewed-content"><div className="reviewed-status"><strong>Fachlich geprüft</strong><span>Stand: {content.reviewedOn}</span></div><p className="lesson-lead">{content.intro}</p>{content.sections.map((section) => <section className="content-section" key={section.heading}><h2>{section.heading}</h2>{section.paragraphs?.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}{section.bullets && <ul>{section.bullets.map((bullet) => <li key={bullet}>{bullet}</li>)}</ul>}{section.codeBlocks && <div className="lesson-code-grid">{section.codeBlocks.map((block) => <div className="lesson-code" key={block.label}><h3>{block.label}</h3><pre><code>{block.code}</code></pre></div>)}</div>}{section.table && <div className="lesson-table-wrap"><table><thead><tr>{section.table.headers.map((header) => <th key={header}>{header}</th>)}</tr></thead><tbody>{section.table.rows.map((row, rowIndex) => <tr key={rowIndex}>{row.map((cell, cellIndex) => <td key={cellIndex}>{cell}</td>)}</tr>)}</tbody></table></div>}</section>)}<section className="content-sources"><h2>Quellen zur fachlichen Prüfung</h2><ul>{content.sources.map((source) => <li key={source.url}><a href={source.url} target="_blank" rel="noreferrer">{source.label}</a></li>)}</ul></section></div>
    <LessonDownload downloadHref={`/api/lernpfade/datenbanken/${item.slug}/pdf`} lessonHref={`/lernpfade/datenbanken/${item.slug}`} />
    <nav className="lesson-pagination" aria-label="Seitennavigation">{previous ? <Link href={`/lernpfade/datenbanken/${previous.slug}`}><small>Zurück</small><span>{previous.title}</span></Link> : <span />}{next && <LessonCompleteNext learningPath="datenbanken" slug={item.slug} nextHref={`/lernpfade/datenbanken/${next.slug}`} nextTitle={next.title} />}</nav>
  </article></main></>
}
