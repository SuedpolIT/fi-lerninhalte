import type { Metadata } from 'next'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { Brand } from '@/components/Brand'
import { LessonDownload } from '@/components/LessonDownload'
import { SiteHeader } from '@/components/SiteHeader'
import { projectPaths } from '@/data/projectPaths'
import { projectApplicationErrorsContent as content } from '@/data/projectApplicationErrorsContent'

type Props = { params: Promise<{ richtung: string }> }

export const metadata: Metadata = {
  title: 'Typische Fehler im Projektantrag und wie man sie vermeidet',
  description: 'Typische Schwachstellen in Projektanträgen der IT-Berufe erkennen und vermeiden.',
}

export default async function ProjectApplicationErrorsPage({ params }: Props) {
  const { richtung } = await params
  const path = projectPaths.find((item) => item.slug === richtung)
  if (!path || richtung !== 'systemintegration') notFound()

  const applicationHref = `/lernpfade/abschlussprojekt/${richtung}/projektantrag`

  return <><SiteHeader /><main className="lesson-layout container">
    <aside className="lesson-sidebar"><Link className="sidebar-back" href={applicationHref}>← Der Projektantrag</Link><nav aria-label="Seitennavigation"><Link href={applicationHref}>Grundlagen des Projektantrags</Link><Link className="is-active" href={`${applicationHref}/typische-fehler`}>Typische Fehler vermeiden</Link></nav></aside>
    <article className="lesson-content"><nav className="breadcrumbs"><Link href="/">Startseite</Link><span>/</span><Link href="/lernpfade/abschlussprojekt">Abschlussprojekt</Link><span>/</span><Link href={`/lernpfade/abschlussprojekt/${richtung}`}>{path.title}</Link><span>/</span><Link href={applicationHref}>Projektantrag</Link><span>/</span><span>Typische Fehler</span></nav>
      <span className="section-kicker">Projektantrag · Zusatzseite</span><h1>Typische Fehler und wie man sie vermeidet</h1>
      <div className="reviewed-content"><div className="reviewed-status"><strong>Fachlich geprüft</strong><span>Stand: {content.reviewedOn}</span></div><p className="lesson-lead">{content.intro}</p>
        <section className="content-section"><h2>Wichtig vorab</h2><p>Die regional zuständige IHK entscheidet über Formular, Frist, zulässige Projektzeit, Anhänge und Genehmigung. Diese Seite hilft bei der inhaltlichen Qualität, ersetzt aber kein aktuelles Merkblatt und keine individuelle Rückmeldung des Prüfungsausschusses.</p></section>
        {content.sections.map((section) => <section className="content-section" key={section.heading}><h2>{section.heading}</h2>{section.paragraphs?.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}{section.bullets && <ul>{section.bullets.map((bullet) => <li key={bullet}>{bullet}</li>)}</ul>}{section.timeline && <div className="content-timeline">{section.timeline.map((entry) => <div key={entry.label}><strong>{entry.label}</strong><p>{entry.text}</p></div>)}</div>}{section.table && <div className="lesson-table-wrap"><table><thead><tr>{section.table.headers.map((header) => <th key={header}>{header}</th>)}</tr></thead><tbody>{section.table.rows.map((row, rowIndex) => <tr key={rowIndex}>{row.map((cell, cellIndex) => <td key={cellIndex}>{cell}</td>)}</tr>)}</tbody></table></div>}</section>)}
        <section className="content-sources"><h2>Quellen zur fachlichen Prüfung</h2><p>Grundlage der Fehlerbilder ist außerdem die bereitgestellte Auswertung zahlreicher Projektanträge.</p><ul>{content.sources.map((source) => <li key={source.url}><a href={source.url} target="_blank" rel="noreferrer">{source.label}</a></li>)}</ul></section>
      </div>
      <LessonDownload downloadHref={`/api/lernpfade/abschlussprojekt/${richtung}/projektantrag/typische-fehler/pdf`} lessonHref={`${applicationHref}/typische-fehler`} />
      <nav className="lesson-pagination" aria-label="Seitennavigation"><Link href={applicationHref}><small>Zurück</small><span>Der Projektantrag</span></Link><Link href={`/lernpfade/abschlussprojekt/${richtung}/projektdurchfuehrung`}><small>Danach</small><span>Die Durchführung des Projekts</span></Link></nav>
    </article>
  </main><footer><div className="container footer-inner"><Brand href="/" light /><p>Abschlussprojekt · {path.title}</p><Link href={`/lernpfade/abschlussprojekt/${richtung}`}>Alle Kapitel</Link></div></footer></>
}
