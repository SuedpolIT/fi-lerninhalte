import type { Access, CollectionConfig, PayloadRequest } from 'payload'

const isCMSUser = ({ req }: { req: PayloadRequest }) => req.user?.collection === 'cms-users'

const createCMSUser: Access = async ({ req }) => {
  if (req.user?.collection === 'cms-users') return true

  const existing = await req.payload.count({ collection: 'cms-users' })
  return existing.totalDocs === 0
}

export const CMSUsers: CollectionConfig = {
  slug: 'cms-users',
  labels: { singular: 'CMS-Benutzer', plural: 'CMS-Benutzer' },
  admin: {
    useAsTitle: 'email',
    group: 'Administration',
    description: 'Konten für Redaktion und Administration. Diese Konten sind von den Lernportal-Konten getrennt.',
  },
  auth: true,
  access: {
    admin: isCMSUser,
    create: createCMSUser,
    read: isCMSUser,
    update: isCMSUser,
    delete: isCMSUser,
  },
  fields: [
    {
      name: 'role',
      label: 'CMS-Rolle',
      type: 'select',
      required: true,
      defaultValue: 'editor',
      options: [
        { label: 'Redaktion', value: 'editor' },
        { label: 'Administration', value: 'admin' },
      ],
    },
  ],
}
