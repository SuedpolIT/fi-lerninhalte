import type { Metadata } from 'next'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { Brand } from '@/components/Brand'
import { SiteHeader } from '@/components/SiteHeader'
import { LessonProgressControl } from '@/components/LessonProgressControl'
import { LessonCompleteNext } from '@/components/LessonCompleteNext'
import { partOneContent } from '@/data/examPreparationPartOneContent'
import { partOneChapters, partOneExamTitle, partOneTitle } from '@/data/examPreparationPaths'

type Props = { params: Promise<{ chapter: string }> }

const related: Record<string, { href: string; label: string }[]> = {
  'hard-und-software': [
    { href: '/lernpfade/hardwaregrundlagen/1-grundlagen-rechentechnik-datenverarbeitung-1-2-pc-eva-zusammenfassung-pdf', label: 'Geräteklassen und EVA-Prinzip' },
    { href: '/lernpfade/hardwaregrundlagen/13-software-15-1-software-pdf', label: 'Softwarearten und Lizenzmodelle' },
    { href: '/lernpfade/hardwaregrundlagen/4-peripherie-schnittstellen-4-6-formelsammlung-berechnungen-pdf', label: 'Technische Berechnungen und Einheiten' },
  ],
  'arbeitsplatz-konfigurieren': [
    { href: '/lernpfade/hardwaregrundlagen/9-bios-uefi-9-1-schulung-bios-uefi-pdf', label: 'BIOS und UEFI' },
    { href: '/lernpfade/hardwaregrundlagen/13-software-15-2-schulung-betriebssysteme-pdf', label: 'Betriebssysteme und Systemaufbau' },
    { href: '/lernpfade/netzwerkgrundlagen/4-2-ipv4-aufbau-subnetting', label: 'IPv4-Konfiguration und Subnetting' },
    { href: '/lernpfade/netzwerkgrundlagen/7-3-firewall-dmz', label: 'Firewall und Schutz von Netzwerkzugängen' },
  ],
  'nutzung-einweisen': [
    { href: '/lernpfade/hardwaregrundlagen/2-periepherie-eingabegerate-2-1-tastatur-maus-pdf', label: 'Ergonomische Eingabegeräte' },
    { href: '/lernpfade/hardwaregrundlagen/13-software-15-2-schulung-betriebssysteme-pdf', label: 'Bedienkonzepte von Betriebssystemen' },
  ],
  leistungserbringung: [
    { href: '/lernpfade/hardwaregrundlagen/10-backup-systeme-10-1-datensicherungskonzept-neu-pdf', label: 'Datensicherungskonzept und Dokumentation' },
    { href: '/lernpfade/netzwerkgrundlagen/2-4-kabelfehler', label: 'Fehlerprüfung und dokumentierte Messergebnisse' },
  ],
}

export function generateStaticParams() {
  return partOneChapters.slice(1).filter((chapter) => chapter.slug !== 'pruefungssimulation').map((chapter) => ({ chapter: chapter.slug }))
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { chapter: slug } = await params
  const chapter = partOneChapters.find((item) => item.slug === slug)
  return { title: chapter ? `${chapter.title} | ${partOneExamTitle}` : 'Kapitel nicht gefunden' }
}

export default async function PartOneChapterPage({ params }: Props) {
  const { chapter: slug } = await params
  const index = partOneChapters.findIndex((item) => item.slug === slug)
  const chapter = partOneChapters[index]
  const content = partOneContent[slug]
  if (!chapter || !content || index === 0) notFound()
  const previous = partOneChapters[index - 1]
  const next = partOneChapters[index + 1]

  return <><SiteHeader /><main className="lesson-layout container">
    <aside className="lesson-sidebar"><Link className="sidebar-back" href="/lernpfade/pruefungsvorbereitung-teil-1">← Prüfungsvorbereitung Teil 1</Link><nav aria-label="Kapitelnavigation">{partOneChapters.map((item, itemIndex) => <Link className={item.slug === slug ? 'is-active' : undefined} href={`/lernpfade/pruefungsvorbereitung-teil-1/${item.slug}`} key={item.slug}>{String(itemIndex + 1).padStart(2, '0')} · {shortTitle(item.slug)}</Link>)}</nav></aside>
    <article className="lesson-content"><nav className="breadcrumbs"><Link href="/">Startseite</Link><span>/</span><Link href="/lernpfade/pruefungsvorbereitung-teil-1">Prüfungsvorbereitung Teil 1</Link><span>/</span><span>Kapitel {String(index + 1).padStart(2, '0')}</span></nav><span className="section-kicker">{partOneTitle} · Kapitel {String(index + 1).padStart(2, '0')}</span><h1>{chapter.title}</h1><LessonProgressControl learningPath="pruefungsvorbereitung-teil-1" slug={chapter.slug} title={chapter.title} />
      <div className="reviewed-content"><div className="reviewed-status"><strong>Am ZPA-Prüfungskatalog ausgerichtet</strong><span>Stand: {content.reviewedOn}</span></div><p className="lesson-lead">{content.intro}</p>
        {content.sections.map((section) => <section className="content-section" key={section.heading}><h2>{section.heading}</h2>{section.paragraphs?.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}{section.bullets && <ul>{section.bullets.map((bullet) => <li key={bullet}>{bullet}</li>)}</ul>}{section.timeline && <div className="content-timeline">{section.timeline.map((entry) => <div key={entry.label}><strong>{entry.label}</strong><p>{entry.text}</p></div>)}</div>}{section.table && <div className="lesson-table-wrap"><table><thead><tr>{section.table.headers.map((header) => <th key={header}>{header}</th>)}</tr></thead><tbody>{section.table.rows.map((row, rowIndex) => <tr key={rowIndex}>{row.map((cell, cellIndex) => <td key={cellIndex}>{cell}</td>)}</tr>)}</tbody></table></div>}</section>)}
        {related[slug]?.length > 0 && <section className="content-section related-learning-links"><h2>Passende Grundlagen vertiefen</h2><p>Die folgenden Lernseiten erklären technische Einzelthemen ausführlicher:</p><ul>{related[slug].map((link) => <li key={link.href}><Link href={link.href}><span>{link.label}</span><strong aria-hidden="true">→</strong></Link></li>)}</ul></section>}
        <details className="revision-notes"><summary>Fachliche Einordnung</summary><ul>{content.notes.map((note) => <li key={note}>{note}</li>)}</ul></details>
      </div><nav className="lesson-pagination" aria-label="Seitennavigation"><Link href={`/lernpfade/pruefungsvorbereitung-teil-1/${previous.slug}`}><small>Zurück</small><span>{previous.title}</span></Link>{next ? <LessonCompleteNext learningPath="pruefungsvorbereitung-teil-1" slug={chapter.slug} nextHref={`/lernpfade/pruefungsvorbereitung-teil-1/${next.slug}`} nextTitle={next.title} /> : <Link href="/lernpfade/pruefungsvorbereitung-teil-1"><small>Zur Übersicht</small><span>Alle Kapitel</span></Link>}</nav>
    </article>
  </main><footer><div className="container footer-inner"><Brand href="/" light /><p>{partOneExamTitle}</p><Link href="/lernpfade/pruefungsvorbereitung-teil-1">Alle Kapitel</Link></div></footer></>
}

function shortTitle(slug: string) {
  return ({ kundenbedarfe: 'Kundenbedarfe', 'hard-und-software': 'Hard- und Software', 'arbeitsplatz-konfigurieren': 'Arbeitsplatz konfigurieren', 'nutzung-einweisen': 'Nutzung einweisen', leistungserbringung: 'Leistungserbringung', pruefungssimulation: 'Prüfungssimulation' } as Record<string, string>)[slug]
}
