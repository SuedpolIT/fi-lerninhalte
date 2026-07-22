import path from 'node:path'
import type { CollectionConfig } from 'payload'

export const Materials: CollectionConfig = {
  slug: 'materials',
  labels: { singular: 'Unterlage', plural: 'Unterlagen' },
  admin: {
    useAsTitle: 'title',
    defaultColumns: ['title', 'filename', 'updatedAt'],
    group: 'Lerninhalte',
  },
  access: { read: () => true },
  upload: {
    staticDir: path.resolve(process.cwd(), 'media'),
    mimeTypes: ['application/pdf'],
  },
  fields: [
    { name: 'title', label: 'Titel', type: 'text', required: true },
  ],
}
