import type { CollectionConfig } from 'payload'

export const Users: CollectionConfig = {
  slug: 'users',
  admin: { useAsTitle: 'email' },
  auth: true,
  fields: [
    {
      name: 'role',
      label: 'Rolle',
      type: 'select',
      required: true,
      defaultValue: 'learner',
      options: [
        { label: 'Auszubildende', value: 'learner' },
        { label: 'Dozent', value: 'instructor' },
        { label: 'Administration', value: 'admin' },
      ],
    },
    {
      name: 'labsEnabled',
      label: 'Labs freigeschaltet',
      type: 'checkbox',
      defaultValue: false,
      admin: {
        description: 'Erlaubt Auszubildenden den Zugriff auf interaktive Übungsumgebungen.',
      },
    },
  ],
}
