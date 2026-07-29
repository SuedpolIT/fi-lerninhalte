import Image from 'next/image'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { hardwareChapters, hardwareLessons } from '@/data/hardwareStructure'
import { hardwareContent } from '@/data/hardwareContent'
import { Brand } from '@/components/Brand'
import { LessonProgressControl } from '@/components/LessonProgressControl'

type Props = { params: Promise<{ slug: string }> }

export function generateStaticParams() {
  return hardwareLessons.map((lesson) => ({ slug: lesson.slug }))
}

export async function generateMetadata({ params }: Props) {
  const { slug } = await params
  const lesson = hardwareLessons.find((item) => item.slug === slug)
  return { title: lesson ? `${lesson.title} | Hardwaregrundlagen` : 'Hardwaregrundlagen' }
}

export default async function HardwareLessonPage({ params }: Props) {
  const { slug } = await params
  const index = hardwareLessons.findIndex((item) => item.slug === slug)
  if (index < 0) notFound()
  const lesson = hardwareLessons[index]
  const previous = hardwareLessons[index - 1]
  const next = hardwareLessons[index + 1]
  const content = hardwareContent[lesson.slug]

  return <>
    <div className="utility-bar"><div className="container"><span>Lernportal für angehende Fachinformatiker</span><a href="/admin">Administration</a></div></div>
    <header className="site-header"><div className="container header-inner"><Brand /><nav className="nav"><Link href="/lernpfade/hardwaregrundlagen">Alle Kapitel</Link><Link className="nav-search" href="/suche"><span aria-hidden="true">⌕</span> Suche</Link><Link className="nav-cta" href="/admin">CMS öffnen</Link></nav></div></header>
    <main className="lesson-layout container">
      <aside className="lesson-sidebar"><Link className="sidebar-back" href="/lernpfade/hardwaregrundlagen">← Hardwaregrundlagen</Link><nav aria-label="Kapitelnavigation">{hardwareChapters.map((chapter) => <Link href={`/lernpfade/hardwaregrundlagen#${chapter.slug}`} key={chapter.slug}>{String(chapter.order).padStart(2, '0')} · {chapter.title}</Link>)}</nav></aside>
      <article className="lesson-content">
        <nav className="breadcrumbs"><Link href="/">Startseite</Link><span>/</span><Link href="/lernpfade/hardwaregrundlagen">Hardwaregrundlagen</Link><span>/</span><span>{lesson.chapter.title}</span></nav>
        <span className="section-kicker">Kapitel {String(lesson.chapter.order).padStart(2, '0')}</span>
        {lesson.group && <p className="lesson-group">{lesson.group}</p>}
        <h1>{lesson.title}</h1>
        <LessonProgressControl learningPath="hardwaregrundlagen" slug={lesson.slug} title={lesson.title} />
        {content ? <div className="reviewed-content">
          <div className="reviewed-status"><strong>Fachlich geprüft</strong><span>Stand: {content.reviewedOn}</span></div>
          <p className="lesson-lead">{content.intro}</p>
          {content.sections.map((section) => <section className="content-section" key={section.heading}>
            <h2>{section.heading}</h2>
            {section.paragraphs?.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
            {section.image && <figure className={`lesson-figure${section.image.src.endsWith('.svg') ? ' lesson-diagram' : ''}`}><a className="lesson-image-link" href={section.image.src} target="_blank" rel="noreferrer" aria-label={`${section.image.alt} in Originalgröße öffnen`}><Image src={section.image.src} alt={section.image.alt} width={1536} height={1024} sizes="(max-width: 900px) 100vw, 820px" unoptimized /></a><figcaption>{section.image.caption}{section.image.src.endsWith('.svg') && <a className="lesson-image-enlarge" href={section.image.src} target="_blank" rel="noreferrer">Originalgröße öffnen ↗</a>}</figcaption></figure>}
            {section.gallery && <div className="lesson-gallery">{section.gallery.map((image) => <figure className="lesson-figure" key={image.src}><a className="lesson-image-link" href={image.src} target="_blank" rel="noreferrer" aria-label={`${image.alt} in Originalgröße öffnen`}><Image src={image.src} alt={image.alt} width={1200} height={800} sizes="(max-width: 600px) 100vw, (max-width: 900px) 50vw, 280px" unoptimized /></a><figcaption>{image.caption}</figcaption></figure>)}</div>}
            {section.bullets && <ul>{section.bullets.map((bullet) => <li key={bullet}>{bullet}</li>)}</ul>}
            {section.codeBlocks && <div className="lesson-code-grid">{section.codeBlocks.map((item) => <div className="lesson-code" key={item.label}><h3>{item.label}</h3><pre><code>{item.code}</code></pre></div>)}</div>}
            {section.formulas && <div className="formula-grid">{section.formulas.map((item) => <div className="formula-card" key={item.label}><h3>{item.label}</h3><code>{item.formula}</code><div className="formula-example">{item.example.map((line) => <p key={line}>{line}</p>)}</div></div>)}</div>}
            {section.timeline && <div className="content-timeline">{section.timeline.map((entry) => <div key={entry.label}><strong>{entry.label}</strong><p>{entry.text}</p></div>)}</div>}
            {section.table && <div className={`lesson-table-wrap${section.table.headers.join('|') === 'Stärken|Grenzen|Typische Verwendung' ? ' lesson-table-balanced' : ''}`}><table><thead><tr>{section.table.headers.map((header, headerIndex) => <th key={`${header}-${headerIndex}`}>{header}</th>)}</tr></thead><tbody>{section.table.rows.map((row, rowIndex) => <tr key={`${row.join('|')}-${rowIndex}`}>{row.map((cell, cellIndex) => <td key={`${rowIndex}-${cellIndex}`}>{cell}</td>)}</tr>)}</tbody></table></div>}
          </section>)}
          <details className="revision-notes"><summary>Fachliche Einordnung und Aktualisierungen</summary><ul>{content.notes.map((note) => <li key={note}>{note}</li>)}</ul></details>
          <section className="content-sources"><h2>Quellen zur fachlichen Prüfung</h2><ul>{content.sources.map((source) => <li key={source.url}><a href={source.url} target="_blank" rel="noreferrer">{source.label}</a></li>)}</ul></section>
        </div> : <div className="content-status"><span>Inhaltliche Prüfung ausstehend</span><p>Die Seitenstruktur wurde aus dem vorhandenen Unterrichtsmaterial übernommen. Der Inhalt wird nach fachlicher Prüfung und Aktualisierung an dieser Stelle als Webseite bereitgestellt.</p><dl><div><dt>Quelle</dt><dd>{lesson.sourcePath}</dd></div><div><dt>Ausgangsformat</dt><dd>{lesson.sourceType}</dd></div></dl></div>}
        <section className="lesson-download" aria-labelledby="lesson-download-heading">
          <div><span className="section-kicker">Unterlage mitnehmen</span><h2 id="lesson-download-heading">Diese Lernseite als PDF</h2><p>Die PDF wird aus demselben Inhalt wie diese Lernseite erstellt und enthält Texte, Tabellen, Formeln, Abbildungen sowie Quellen.</p></div>
          <a className="lesson-download-button" href={`/api/lernpfade/hardwaregrundlagen/${lesson.slug}/pdf`} download>PDF herunterladen <span aria-hidden="true">↓</span></a>
        </section>
        <nav className="lesson-pagination" aria-label="Seitennavigation">{previous ? <Link href={`/lernpfade/hardwaregrundlagen/${previous.slug}`}><small>Zurück</small><span>{previous.title}</span></Link> : <span/>}{next && <Link href={`/lernpfade/hardwaregrundlagen/${next.slug}`}><small>Weiter</small><span>{next.title}</span></Link>}</nav>
      </article>
    </main>
  </>
}
