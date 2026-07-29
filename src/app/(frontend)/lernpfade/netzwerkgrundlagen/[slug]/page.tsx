import Link from 'next/link'
import Image from 'next/image'
import { notFound } from 'next/navigation'
import { Brand } from '@/components/Brand'
import { LessonProgressControl } from '@/components/LessonProgressControl'
import { networkChapters, networkLessons } from '@/data/networkStructure'
import { networkContent } from '@/data/networkContent'

type Props = { params: Promise<{ slug: string }> }
export function generateStaticParams() { return networkLessons.map((item) => ({ slug: item.slug })) }
export async function generateMetadata({ params }: Props) { const { slug } = await params; const item = networkLessons.find((entry) => entry.slug === slug); return { title: item ? `${item.title} | Netzwerkgrundlagen` : 'Netzwerkgrundlagen' } }

export default async function NetworkLessonPage({ params }: Props) {
  const { slug } = await params
  const index = networkLessons.findIndex((entry) => entry.slug === slug)
  if (index < 0) notFound()
  const item = networkLessons[index]; const previous = networkLessons[index - 1]; const next = networkLessons[index + 1]; const content = networkContent[item.slug]
  return <>
    <div className="utility-bar"><div className="container"><span>Lernportal für angehende Fachinformatiker</span><a href="/admin">Administration</a></div></div>
    <header className="site-header"><div className="container header-inner"><Brand /><nav className="nav"><Link href="/lernpfade/netzwerkgrundlagen">Alle Kapitel</Link><Link className="nav-search" href="/suche"><span aria-hidden="true">⌕</span> Suche</Link><Link className="nav-cta" href="/admin">CMS öffnen</Link></nav></div></header>
    <main className="lesson-layout container"><aside className="lesson-sidebar"><Link className="sidebar-back" href="/lernpfade/netzwerkgrundlagen">← Netzwerkgrundlagen</Link><nav aria-label="Kapitelnavigation">{networkChapters.map((chapter) => <Link href={`/lernpfade/netzwerkgrundlagen#${chapter.slug}`} key={chapter.slug}>{String(chapter.order).padStart(2, '0')} · {chapter.title}</Link>)}</nav></aside>
      <article className="lesson-content"><nav className="breadcrumbs"><Link href="/">Startseite</Link><span>/</span><Link href="/lernpfade/netzwerkgrundlagen">Netzwerkgrundlagen</Link><span>/</span><span>{item.chapter.title}</span></nav><span className="section-kicker">Kapitel {String(item.chapter.order).padStart(2, '0')}</span><h1>{item.title}</h1><LessonProgressControl learningPath="netzwerkgrundlagen" slug={item.slug} title={item.title} />
        {content ? <div className="reviewed-content"><div className="reviewed-status"><strong>Fachlich geprüft</strong><span>Stand: {content.reviewedOn}</span></div><p className="lesson-lead">{content.intro}</p>
          {content.sections.map((section) => <section className="content-section" key={section.heading}><h2>{section.heading}</h2>{section.paragraphs?.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
            {section.image && <figure className={`lesson-figure${section.image.src.endsWith('.svg') ? ' lesson-diagram' : ''}`}><a className="lesson-image-link" href={section.image.src} target="_blank" rel="noreferrer"><Image src={section.image.src} alt={section.image.alt} width={1536} height={1024} sizes="(max-width: 900px) 100vw, 820px" unoptimized /></a><figcaption>{section.image.caption}{section.image.src.endsWith('.svg') && <a className="lesson-image-enlarge" href={section.image.src} target="_blank" rel="noreferrer">Originalgröße öffnen ↗</a>}</figcaption></figure>}
            {section.bullets && <ul>{section.bullets.map((bullet) => <li key={bullet}>{bullet}</li>)}</ul>}
            {section.timeline && <div className="content-timeline">{section.timeline.map((entry) => <div key={entry.label}><strong>{entry.label}</strong><p>{entry.text}</p></div>)}</div>}
            {section.table && <div className={`lesson-table-wrap${section.table.headers.join('|') === 'Stärken|Grenzen' ? ' lesson-table-peer' : ''}`}><table>{section.table.headers.join('|') === 'Stärken|Grenzen' && <colgroup><col /><col /></colgroup>}<thead><tr>{section.table.headers.map((header, headerIndex) => <th key={`${header}-${headerIndex}`}>{header}</th>)}</tr></thead><tbody>{section.table.rows.map((row, rowIndex) => <tr key={`${row.join('|')}-${rowIndex}`}>{row.map((cell, cellIndex) => <td key={`${rowIndex}-${cellIndex}`}>{cell}</td>)}</tr>)}</tbody></table></div>}
          </section>)}
          <details className="revision-notes"><summary>Fachliche Einordnung und Aktualisierungen</summary><ul>{content.notes.map((note) => <li key={note}>{note}</li>)}</ul></details><section className="content-sources"><h2>Quellen zur fachlichen Prüfung</h2><ul>{content.sources.map((source) => <li key={source.url}><a href={source.url} target="_blank" rel="noreferrer">{source.label}</a></li>)}</ul></section>
        </div> : <div className="content-status"><span>Inhaltliche Prüfung ausstehend</span><p>Die Lernseite ist entsprechend der vorhandenen Unterrichtsstruktur angelegt. Der vollständige Inhalt wird im nächsten Schritt geprüft, aktualisiert und als Webseite ausgearbeitet.</p><dl><div><dt>Quelle</dt><dd>{item.sourcePath}</dd></div><div><dt>Ausgangsformat</dt><dd>{item.sourceType}</dd></div></dl></div>}
        {content && <section className="lesson-download" aria-labelledby="lesson-download-heading"><div><span className="section-kicker">Unterlage mitnehmen</span><h2 id="lesson-download-heading">Diese Lernseite als PDF</h2><p>Die PDF wird aus demselben Inhalt wie diese Lernseite erstellt und enthält Texte, Tabellen, Abbildungen sowie Quellen.</p></div><a className="lesson-download-button" href={`/api/lernpfade/netzwerkgrundlagen/${item.slug}/pdf`} download>PDF herunterladen <span aria-hidden="true">↓</span></a></section>}
        <nav className="lesson-pagination" aria-label="Seitennavigation">{previous ? <Link href={`/lernpfade/netzwerkgrundlagen/${previous.slug}`}><small>Zurück</small><span>{previous.title}</span></Link> : <span/>}{next && <Link href={`/lernpfade/netzwerkgrundlagen/${next.slug}`}><small>Weiter</small><span>{next.title}</span></Link>}</nav>
      </article></main>
  </>
}
