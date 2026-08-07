export const partOneTitle = 'Prüfungsvorbereitung für die schriftliche Abschlussprüfung Teil 1'
export const partTwoTitle = 'Prüfungsvorbereitung für die schriftliche Abschlussprüfung Teil 2'

export const partOneExamTitle = 'Einrichten eines IT-gestützten Arbeitsplatzes'

export const partOneChapters = [
  { slug: 'kundenbedarfe', title: 'Kundenbedarfe zielgruppengerecht ermitteln' },
  { slug: 'hard-und-software', title: 'Hard- und Software auswählen und ihre Beschaffung einleiten' },
  { slug: 'arbeitsplatz-konfigurieren', title: 'Einen IT-Arbeitsplatz konfigurieren und testen und dabei die Bestimmungen und die betrieblichen Vorgaben zum Datenschutz, zur IT-Sicherheit und zur Qualitätssicherung einhalten' },
  { slug: 'nutzung-einweisen', title: 'Kunden und Kundinnen in die Nutzung des Arbeitsplatzes einweisen' },
  { slug: 'leistungserbringung', title: 'Die Leistungserbringung kontrollieren und protokollieren' },
  { slug: 'pruefungssimulation', title: 'Prüfungssimulation' },
] as const

export const writtenExamPaths = [
  { slug: 'systemintegration', title: 'Systemintegration' },
  { slug: 'anwendungsentwicklung', title: 'Anwendungsentwicklung' },
  { slug: 'daten-und-prozessanalyse', title: 'Daten- und Prozessanalyse' },
  { slug: 'digitale-vernetzung', title: 'Digitale Vernetzung' },
] as const

export const systemIntegrationPartTwoSections = [
  {
    slug: 'konzeption-administration-it-systeme',
    title: 'Konzeption und Administration von IT-Systemen',
    durationMinutes: 90,
    weight: 10,
    chapters: [
      { slug: 'it-systeme-planen-konfigurieren', title: 'IT-Systeme für unterschiedliche Anforderungen planen und konfigurieren' },
      { slug: 'it-systeme-administrieren-betreiben', title: 'IT-Systeme administrieren und betreiben' },
      { slug: 'speicherloesungen-integrieren-verwalten', title: 'Speicherlösungen integrieren und verwalten' },
      { slug: 'automatisierte-systemverwaltung', title: 'Programme zur automatisierten Systemverwaltung erstellen' },
    ],
  },
  {
    slug: 'analyse-entwicklung-netzwerke',
    title: 'Analyse und Entwicklung von Netzwerken',
    durationMinutes: 90,
    weight: 10,
    chapters: [
      { slug: 'netzwerkprotokolle-auswaehlen-einsetzen', title: 'Netzwerkprotokolle anwendungsbezogen auswählen und einsetzen' },
      { slug: 'netzwerkkomponenten-auswaehlen-konfigurieren', title: 'Netzwerkkomponenten bedarfsgerecht auswählen und konfigurieren' },
      { slug: 'it-sicherheit-in-netzwerken', title: 'Die IT-Sicherheit in Netzwerken sicherstellen' },
      { slug: 'netzwerkbetrieb-verfuegbarkeit', title: 'Den Betrieb und die Verfügbarkeit von Netzwerken überwachen und gewährleisten' },
    ],
  },
  {
    slug: 'wirtschafts-sozialkunde',
    title: 'Wirtschafts- und Sozialkunde',
    durationMinutes: 60,
    weight: 10,
    chapters: [
      { slug: 'berufsbildung-arbeits-tarifrecht', title: 'Berufsbildung sowie Arbeits- und Tarifrecht' },
      { slug: 'organisation-ausbildungsbetrieb', title: 'Aufbau und Organisation des Ausbildungsbetriebes' },
      { slug: 'sicherheit-gesundheitsschutz-arbeit', title: 'Sicherheit und Gesundheitsschutz bei der Arbeit' },
      { slug: 'umweltschutz', title: 'Umweltschutz' },
      { slug: 'vernetztes-zusammenarbeiten', title: 'Vernetztes Zusammenarbeiten unter Nutzung digitaler Medien' },
    ],
  },
] as const

export const systemIntegrationPartTwoChapters = systemIntegrationPartTwoSections.flatMap((section, sectionIndex) =>
  section.chapters.map((chapter, chapterIndex) => ({
    ...chapter,
    sectionSlug: section.slug,
    sectionTitle: section.title,
    number: `${String(sectionIndex + 1).padStart(2, '0')}.${String(chapterIndex + 1).padStart(2, '0')}`,
  })),
)
