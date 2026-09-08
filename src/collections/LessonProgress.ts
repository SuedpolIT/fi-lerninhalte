import type { CollectionConfig } from 'payload'

export const LessonProgress: CollectionConfig = {
  slug: 'lesson-progress',
  labels: { singular: 'Lernfortschritt', plural: 'Lernfortschritte' },
  admin: { useAsTitle: 'lessonTitle', group: 'Lernfortschritt' },
  access: {
    read: ({ req }) => req.user ? { user: { equals: req.user.id } } : false,
    create: () => false,
    update: ({ req }) => req.user ? { user: { equals: req.user.id } } : false,
    delete: ({ req }) => req.user ? { user: { equals: req.user.id } } : false,
  },
  fields: [
    { name: 'user', type: 'relationship', relationTo: 'users', required: true, index: true },
    { name: 'learningPath', label: 'Lernpfad', type: 'select', required: true, options: [
      { label: 'Hardwaregrundlagen', value: 'hardwaregrundlagen' },
      { label: 'Netzwerkgrundlagen', value: 'netzwerkgrundlagen' },
      { label: 'Datenbanken', value: 'datenbanken' },
      { label: 'Prüfungsvorbereitung Teil 1', value: 'pruefungsvorbereitung-teil-1' },
      { label: 'Prüfungsvorbereitung Teil 2 – Systemintegration', value: 'pruefungsvorbereitung-teil-2-systemintegration' },
      { label: 'Abschlussprojekt Systemintegration', value: 'abschlussprojekt-systemintegration' },
      { label: 'Abschlussprojekt Anwendungsentwicklung', value: 'abschlussprojekt-anwendungsentwicklung' },
      { label: 'Abschlussprojekt Daten- und Prozessanalyse', value: 'abschlussprojekt-daten-und-prozessanalyse' },
      { label: 'Abschlussprojekt Digitale Vernetzung', value: 'abschlussprojekt-digitale-vernetzung' },
    ] },
    { name: 'lessonSlug', label: 'Lernseite', type: 'text', required: true, index: true },
    { name: 'lessonTitle', label: 'Titel', type: 'text', required: true },
    { name: 'completed', label: 'Abgeschlossen', type: 'checkbox', defaultValue: false },
    { name: 'lastVisitedAt', label: 'Zuletzt geöffnet', type: 'date', required: true, index: true },
    { name: 'uniqueKey', type: 'text', required: true, unique: true, admin: { hidden: true } },
  ],
}
