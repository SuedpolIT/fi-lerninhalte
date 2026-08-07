import type { Metadata } from 'next'
import Link from 'next/link'
import { Brand } from '@/components/Brand'
import { SiteHeader } from '@/components/SiteHeader'
import { LessonProgressControl } from '@/components/LessonProgressControl'
import { LessonCompleteNext } from '@/components/LessonCompleteNext'
import { partOneContent } from '@/data/examPreparationPartOneContent'
import { partOneExamTitle, partOneTitle } from '@/data/examPreparationPaths'

const content = partOneContent.kundenbedarfe

export const metadata: Metadata = { title: `Kundenbedarfe zielgruppengerecht ermitteln | ${partOneExamTitle}` }

export default function CustomerNeedsPage() {
  return <><SiteHeader /><main className="lesson-layout container">
    <aside className="lesson-sidebar"><Link className="sidebar-back" href="/lernpfade/pruefungsvorbereitung-teil-1">← Prüfungsvorbereitung Teil 1</Link><nav aria-label="Kapitelnavigation"><Link className="is-active" href="/lernpfade/pruefungsvorbereitung-teil-1/kundenbedarfe">01 · Kundenbedarfe</Link><Link href="/lernpfade/pruefungsvorbereitung-teil-1/hard-und-software">02 · Hard- und Software</Link><Link href="/lernpfade/pruefungsvorbereitung-teil-1/arbeitsplatz-konfigurieren">03 · Arbeitsplatz konfigurieren</Link><Link href="/lernpfade/pruefungsvorbereitung-teil-1/nutzung-einweisen">04 · Nutzung einweisen</Link><Link href="/lernpfade/pruefungsvorbereitung-teil-1/leistungserbringung">05 · Leistungserbringung</Link></nav></aside>
    <article className="lesson-content"><nav className="breadcrumbs"><Link href="/">Startseite</Link><span>/</span><Link href="/lernpfade/pruefungsvorbereitung-teil-1">Prüfungsvorbereitung Teil 1</Link><span>/</span><span>Kapitel 01</span></nav><span className="section-kicker">{partOneTitle} · Kapitel 01</span><h1>Kundenbedarfe zielgruppengerecht ermitteln</h1><LessonProgressControl learningPath="pruefungsvorbereitung-teil-1" slug="kundenbedarfe" title="Kundenbedarfe zielgruppengerecht ermitteln" />
      <div className="reviewed-content"><div className="reviewed-status"><strong>Am ZPA-Prüfungskatalog ausgerichtet</strong><span>Stand: {content.reviewedOn}</span></div><p className="lesson-lead">{content.intro}</p>
        {content.sections.map((section) => <section className="content-section" key={section.heading}><h2>{section.heading}</h2>{section.paragraphs?.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}{section.bullets && <ul>{section.bullets.map((bullet) => <li key={bullet}>{bullet}</li>)}</ul>}{section.timeline && <div className="content-timeline">{section.timeline.map((entry) => <div key={entry.label}><strong>{entry.label}</strong><p>{entry.text}</p></div>)}</div>}{section.table && <div className="lesson-table-wrap"><table><thead><tr>{section.table.headers.map((header) => <th key={header}>{header}</th>)}</tr></thead><tbody>{section.table.rows.map((row, rowIndex) => <tr key={rowIndex}>{row.map((cell, cellIndex) => <td key={cellIndex}>{cell}</td>)}</tr>)}</tbody></table></div>}</section>)}
        <section className="content-section related-learning-links"><h2>Passende Grundlagen vertiefen</h2><p>Wenn bei der Bedarfsermittlung technische Anforderungen unklar sind, helfen die bereits ausgearbeiteten Grundlagen bei der Einordnung:</p><ul><li><Link href="/lernpfade/hardwaregrundlagen/1-grundlagen-rechentechnik-datenverarbeitung-1-2-pc-eva-zusammenfassung-pdf"><span>Geräteklassen und EVA-Prinzip in den Hardwaregrundlagen</span><strong aria-hidden="true">→</strong></Link></li><li><Link href="/lernpfade/hardwaregrundlagen/2-periepherie-eingabegerate-2-1-tastatur-maus-pdf"><span>Ergonomische Eingabegeräte und Tastaturen als Arbeitsmittel</span><strong aria-hidden="true">→</strong></Link></li><li><Link href="/lernpfade/netzwerkgrundlagen/1-1-grundlagen-ausdehnung"><span>Aufgaben und Bestandteile eines Netzwerks</span><strong aria-hidden="true">→</strong></Link></li></ul></section>
        <details className="revision-notes"><summary>Fachliche Einordnung</summary><ul>{content.notes.map((note) => <li key={note}>{note}</li>)}</ul></details>
      </div><nav className="lesson-pagination" aria-label="Seitennavigation"><Link href="/lernpfade/pruefungsvorbereitung-teil-1"><small>Zurück</small><span>Kapitelübersicht</span></Link><LessonCompleteNext learningPath="pruefungsvorbereitung-teil-1" slug="kundenbedarfe" nextHref="/lernpfade/pruefungsvorbereitung-teil-1/hard-und-software" nextTitle="Hard- und Software auswählen" /></nav>
    </article>
  </main><footer><div className="container footer-inner"><Brand href="/" light /><p>{partOneExamTitle}</p><Link href="/lernpfade/pruefungsvorbereitung-teil-1">Alle Kapitel</Link></div></footer></>
}
