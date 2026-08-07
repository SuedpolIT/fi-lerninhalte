import type { CollectionConfig } from 'payload'

export const AssessmentResults: CollectionConfig = {
  slug: 'assessment-results',
  labels: { singular: 'Testergebnis', plural: 'Testergebnisse' },
  admin: { useAsTitle: 'assessmentTitle', group: 'Lernfortschritt' },
  access: {
    read: ({ req }) => req.user ? { user: { equals: req.user.id } } : false,
    create: () => false,
    update: ({ req }) => req.user ? { user: { equals: req.user.id } } : false,
    delete: ({ req }) => req.user ? { user: { equals: req.user.id } } : false,
  },
  fields: [
    { name: 'user', type: 'relationship', relationTo: 'users', required: true, index: true },
    { name: 'learningPath', label: 'Grundlagenfach', type: 'select', required: true, options: [
      { label: 'Hardwaregrundlagen', value: 'hardwaregrundlagen' },
      { label: 'Netzwerkgrundlagen', value: 'netzwerkgrundlagen' },
      { label: 'Prüfungsvorbereitung Teil 1 - Simulation 01', value: 'pruefungsvorbereitung-teil-1-simulation-1' },
    ] },
    { name: 'assessmentTitle', label: 'Lernerfolgskontrolle', type: 'text', required: true },
    { name: 'points', label: 'Punkte', type: 'number', required: true, min: 0 },
    { name: 'total', label: 'Maximalpunkte', type: 'number', required: true, min: 1 },
    { name: 'percent', label: 'Ergebnis in Prozent', type: 'number', required: true, min: 0, max: 100 },
    { name: 'passed', label: 'Bestanden', type: 'checkbox', required: true },
    { name: 'attemptedAt', label: 'Durchgeführt am', type: 'date', required: true, index: true },
    { name: 'uniqueKey', type: 'text', required: true, unique: true, admin: { hidden: true } },
  ],
}
