export const labCatalog = [
  {
    slug: 'linux-dateisystem-grundlagen',
    title: 'Linux-Dateisystem kennenlernen',
    description: 'Navigation, Verzeichnisinhalte und Dateiinformationen in einer vorbereiteten Übungsumgebung untersuchen.',
    duration: 'ca. 15 Minuten',
    commands: ['pwd', 'ls', 'ls -la', 'whoami', 'cat aufgabe.txt', 'stat dokument.txt'],
  },
] as const

export type LabSlug = (typeof labCatalog)[number]['slug']
