export const projectChapters = [
  { slug: 'praktikum', title: 'Das Praktikum' },
  { slug: 'projektantrag', title: 'Der Projektantrag' },
  { slug: 'projektdurchfuehrung', title: 'Die Durchführung des Projekts' },
  { slug: 'abschlussdokumentation', title: 'Die Abschlussdokumentation' },
  { slug: 'abschlusspraesentation', title: 'Die Abschlusspräsentation' },
  { slug: 'fachgespraech', title: 'Das Fachgespräch' },
] as const

export const projectPaths = [
  { slug: 'systemintegration', title: 'Systemintegration' },
  { slug: 'anwendungsentwicklung', title: 'Anwendungsentwicklung' },
  { slug: 'daten-und-prozessanalyse', title: 'Daten- und Prozessanalyse' },
  { slug: 'digitale-vernetzung', title: 'Digitale Vernetzung' },
] as const

export type ProjectPathSlug = typeof projectPaths[number]['slug']
