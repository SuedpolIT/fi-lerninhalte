import Link from 'next/link'
import { headers } from 'next/headers'
import { getLabUser } from '@/lib/labs/auth'

const applicationFiles = [
  { slug: 'checkliste-projektantrag', type: 'PDF', title: 'Checkliste Projektantrag', description: '18 Prüfpunkte für Vollständigkeit, Berufsbezug, Niveau, Praxisnähe und Zeitplanung.' },
  { slug: 'bewertungsmatrix-projektdokumentation', type: 'PDF', title: 'Bewertungsmatrix Projektdokumentation', description: 'Orientierung zu Bewertungsschwerpunkten wie Ausgangssituation, Planung, Durchführung, Projektergebnis und Kundendokumentation.' },
  { slug: 'muster-projektantrag-fisi-saarland', type: 'DOCX', title: 'Muster-Projektantrag FISI', description: 'Älteres Strukturbeispiel aus dem Saarland. Produktversionen und Zeitansätze sind nicht als aktuelle Vorgabe zu übernehmen.' },
] as const

const executionFiles = [
  { slug: 'lastenheft-vorlage-erweitert', type: 'DOCX', title: 'Vorlage Lastenheft', description: 'Strukturhilfe für Ziele, Anforderungen, Rahmenbedingungen, Qualitätssicherung und Risiken aus Auftraggebersicht.' },
  { slug: 'pflichtenheft-vorlage-erweitert', type: 'DOCX', title: 'Vorlage Pflichtenheft', description: 'Strukturhilfe für Lösungsarchitektur, technische Umsetzung, Tests, Projektmanagement und Abnahme.' },
] as const

const documentationFiles = [
  { slug: 'bewertung-projektdokumentation-infoblatt', type: 'PDF', title: 'Infoblatt zur Bewertung der Projektdokumentation', description: 'Kommentiertes regionales Bewertungsbeispiel. Vor der Verwendung mit der aktuellen Matrix der eigenen IHK abgleichen.' },
  { slug: 'bewertungsmatrix-projektarbeit', type: 'JPG', title: 'Bewertungsmatrix Projektarbeit', description: 'Übersicht der Kriterien und Gewichtungen des bereitgestellten Bewertungsbeispiels.' },
  { slug: 'checkliste-projektdokumentation', type: 'DOCX', title: 'Checkliste Projektdokumentation', description: 'Arbeitsunterlagen und mögliche Nachweise vom Projekttagebuch bis zur Abnahme kontrollieren.' },
  { slug: 'grundgeruest-projektdokumentation', type: 'DOCX', title: 'Grundgerüst Projektdokumentation', description: 'Ältere Strukturhilfe, die immer an Projekt und aktuelle Vorgaben der zuständigen IHK angepasst werden muss.' },
  { slug: 'muster-abschlussprojekt-fisi', type: 'ZIP', title: 'Muster-Abschlussprojekt FISI', description: 'Umfangreiches älteres Beispiel mit Projektbericht, Kundenunterlagen, Pflichtenheft und Testprotokollen.' },
  { slug: 'muster-abschlussprojekt-fiae', type: 'ZIP', title: 'Muster-Abschlussprojekt FIAE', description: 'Ergänzendes Beispiel für Dokumentstruktur und Anlagen; fachliche Inhalte sind nicht auf FISI übertragbar.' },
] as const

const presentationFiles = [
  { slug: 'bewertungsmatrix-praesentation', type: 'JPG', title: 'Bewertungsmatrix Präsentation', description: 'Bewertungsbeispiel zu Aufbau, Sprache, Zielgruppenorientierung, Medieneinsatz, Visualisierung und Körpersprache.' },
  { slug: 'checkliste-projektpraesentation', type: 'DOCX', title: 'Checkliste Projektpräsentation', description: 'Kontrolliert die wichtigsten Inhalte vom Einstieg über Planung und Durchführung bis zu Abnahme und Fazit.' },
  { slug: 'muster-projektpraesentation-edge', type: 'PPT', title: 'Musterpräsentation „Integration Edge“', description: 'Älteres Beispiel einer vollständigen FISI-Projektpräsentation. Produktstand und Gestaltung sind nicht als aktuelle Vorgabe zu übernehmen.' },
] as const

const technicalDiscussionFiles = [
  { slug: 'bewertungsmatrix-fachgespraech', type: 'JPG', title: 'Bewertungsmatrix Fachgespräch', description: 'Bewertungsbeispiel zu Fachhintergrund, Problemlösung sowie Argumentation und Begründung.' },
] as const

const variants = {
  projektantrag: { title: 'Dateien zum Projektantrag', files: applicationFiles },
  projektdurchfuehrung: { title: 'Vorlagen für Anforderungen und Umsetzung', files: executionFiles },
  abschlussdokumentation: { title: 'Hilfsmittel zur Abschlussdokumentation', files: documentationFiles },
  abschlusspraesentation: { title: 'Hilfsmittel zur Abschlusspräsentation', files: presentationFiles },
  fachgespraech: { title: 'Hilfsmittel zum Fachgespräch', files: technicalDiscussionFiles },
} as const

export async function ProjectDownloads({ lessonHref, variant = 'projektantrag' }: { lessonHref: string; variant?: keyof typeof variants }) {
  const user = await getLabUser(await headers())
  const selection = variants[variant]
  return <section className={`project-downloads${user ? '' : ' is-locked'}`} aria-labelledby="project-downloads-heading">
    <span className="section-kicker">Hilfsmittel</span>
    <h2 id="project-downloads-heading">{selection.title}</h2>
    <p>{user ? 'Die Originalunterlagen stehen lokal und geschützt zum Download bereit.' : 'Diese Hilfsmittel werden angeboten. Der Download steht ausschließlich angemeldeten Nutzern zur Verfügung.'}</p>
    <div className="project-download-list">{selection.files.map((file) => user
      ? <a href={`/api/lernpfade/abschlussprojekt/hilfsmittel/${file.slug}`} download key={file.slug}><span>{file.type}</span><div><strong>{file.title}</strong><small>{file.description}</small></div><b aria-hidden="true">↓</b></a>
      : <div className="project-download-preview" key={file.slug}><span>{file.type}</span><div><strong>{file.title}</strong><small>{file.description}</small></div><b aria-hidden="true">🔒</b></div>)}</div>
    {!user && <Link className="lesson-download-button lesson-download-login" href={`/login?next=${encodeURIComponent(lessonHref)}`}>Für Downloads anmelden <span aria-hidden="true">→</span></Link>}
  </section>
}
