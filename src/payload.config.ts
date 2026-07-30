import { sqliteAdapter } from '@payloadcms/db-sqlite'
import path from 'node:path'
import { buildConfig } from 'payload'
import { fileURLToPath } from 'node:url'
import { LearningPaths } from './collections/LearningPaths'
import { Materials } from './collections/Materials'
import { Users } from './collections/Users'
import { LessonProgress } from './collections/LessonProgress'
import { CMSUsers } from './collections/CMSUsers'

const filename = fileURLToPath(import.meta.url)
const dirname = path.dirname(filename)

export default buildConfig({
  admin: {
    user: CMSUsers.slug,
    importMap: { baseDir: path.resolve(dirname) },
    components: {
      logout: {
        Button: '/components/AdminLogoutButton#AdminLogoutButton',
      },
    },
    meta: { titleSuffix: '– Lernraum CMS' },
  },
  collections: [CMSUsers, Users, Materials, LearningPaths, LessonProgress],
  onInit: async (payload) => {
    const existing = await payload.count({ collection: 'learning-paths' })
    if (existing.totalDocs > 0) return

    await payload.create({
      collection: 'learning-paths',
      data: {
        title: 'Grundlagenfächer', category: 'foundations', order: 10,
        modules: [
          { title: 'Netzwerkgrundlagen' },
          { title: 'Hardwaregrundlagen' },
        ],
      },
    })
    await payload.create({
      collection: 'learning-paths',
      data: {
        title: 'Prüfungsvorbereitung', category: 'exam', order: 20,
        modules: [
          { title: 'Prüfungsvorbereitung Teil 1' },
          { title: 'Prüfungsvorbereitung Abschlussprojekt' },
          { title: 'Prüfungsvorbereitung Teil 2 - FISI' },
        ],
      },
    })
  },
  db: sqliteAdapter({
    client: { url: process.env.DATABASE_URL || 'file:./lerninhalte.db' },
  }),
  secret: process.env.PAYLOAD_SECRET || 'lokale-entwicklung-bitte-vor-deployment-ersetzen',
  typescript: { outputFile: path.resolve(dirname, 'payload-types.ts') },
})
