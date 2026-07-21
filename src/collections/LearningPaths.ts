import type { CollectionConfig } from 'payload'

export const LearningPaths: CollectionConfig = {
  slug: 'learning-paths',
  labels: { singular: 'Lernpfad', plural: 'Lernpfade' },
  admin: {
    useAsTitle: 'title',
    defaultColumns: ['title', 'category', 'order', 'updatedAt'],
    group: 'Lerninhalte',
  },
  defaultSort: 'order',
  access: { read: () => true },
  fields: [
    { name: 'title', label: 'Titel', type: 'text', required: true },
    {
      name: 'category',
      label: 'Kategorie',
      type: 'select',
      required: true,
      options: [
        { label: 'Grundlagenfächer', value: 'foundations' },
        { label: 'Prüfungsvorbereitung', value: 'exam' },
      ],
    },
    { name: 'description', label: 'Einleitung', type: 'textarea', required: true },
    { name: 'order', label: 'Reihenfolge', type: 'number', required: true, defaultValue: 10 },
    {
      name: 'modules',
      label: 'Lernmodule',
      type: 'array',
      required: true,
      minRows: 1,
      labels: { singular: 'Lernmodul', plural: 'Lernmodule' },
      fields: [
        { name: 'title', label: 'Titel', type: 'text', required: true },
        { name: 'label', label: 'Kurzbezeichnung', type: 'text', required: true },
        { name: 'description', label: 'Beschreibung', type: 'textarea', required: true },
        { name: 'href', label: 'Ziel-Link', type: 'text', defaultValue: '#kontakt' },
      ],
    },
  ],
}
