import { sqliteAdapter } from '@payloadcms/db-sqlite'
import path from 'node:path'
import { buildConfig } from 'payload'
import { fileURLToPath } from 'node:url'
import { LearningPaths } from './collections/LearningPaths'
import { Materials } from './collections/Materials'
import { Users } from './collections/Users'
import { LessonProgress } from './collections/LessonProgress'
import { CMSUsers } from './collections/CMSUsers'
import { AssessmentResults } from './collections/AssessmentResults'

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
  collections: [CMSUsers, Users, Materials, LearningPaths, LessonProgress, AssessmentResults],
  onInit: async (payload) => {
    const existing = await payload.find({ collection: 'learning-paths', limit: 100 })
    for (const learningPath of existing.docs) {
      const projectTitles = ['Prüfungsvorbereitung Abschlussprojekt', 'Prüfungsvorbereitung Teil 2 - Das Abschlussprojekt']
      const renamedModules = learningPath.modules?.map((module) => projectTitles.includes(module.title)
        ? { ...module, title: 'Prüfungsvorbereitung Teil 2 - Das Abschlussprojekt, die Präsentation und das Fachgespräch' }
        : module.title === 'Prüfungsvorbereitung Teil 1'
          ? { ...module, title: 'Prüfungsvorbereitung für die schriftliche Abschlussprüfung Teil 1' }
          : module.title === 'Prüfungsvorbereitung Teil 2 - FISI'
            ? { ...module, title: 'Prüfungsvorbereitung für die schriftliche Abschlussprüfung Teil 2' }
            : module)
      const projectModule = renamedModules?.find((module) => module.title === 'Prüfungsvorbereitung Teil 2 - Das Abschlussprojekt, die Präsentation und das Fachgespräch')
      const modules = projectModule ? [...(renamedModules?.filter((module) => module !== projectModule) || []), projectModule] : renamedModules
      if (modules && modules.map((module) => module.title).join('|') !== learningPath.modules?.map((module) => module.title).join('|')) {
        await payload.update({ collection: 'learning-paths', id: learningPath.id, data: { modules } })
      }
    }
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
          { title: 'Prüfungsvorbereitung für die schriftliche Abschlussprüfung Teil 1' },
          { title: 'Prüfungsvorbereitung für die schriftliche Abschlussprüfung Teil 2' },
          { title: 'Prüfungsvorbereitung Teil 2 - Das Abschlussprojekt, die Präsentation und das Fachgespräch' },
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
