import type { CollectionConfig, PayloadRequest } from 'payload'

const isCMSUser = ({ req }: { req: PayloadRequest }) => req.user?.collection === 'cms-users'

export const Users: CollectionConfig = {
  slug: 'users',
  labels: { singular: 'Lernportal-Konto', plural: 'Lernportal-Konten' },
  admin: {
    useAsTitle: 'email',
    group: 'Lernportal',
    description: 'Konten für Lernende und Dozenten im Lernportal. Sie besitzen keinen Zugang zum CMS.',
  },
  auth: true,
  access: {
    admin: isCMSUser,
    create: isCMSUser,
    read: isCMSUser,
    update: isCMSUser,
    delete: isCMSUser,
  },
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
