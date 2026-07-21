import { sqliteAdapter } from '@payloadcms/db-sqlite'
import path from 'node:path'
import { buildConfig } from 'payload'
import { fileURLToPath } from 'node:url'
import { LearningPaths } from './collections/LearningPaths'
import { Users } from './collections/Users'

const filename = fileURLToPath(import.meta.url)
const dirname = path.dirname(filename)

export default buildConfig({
  admin: {
    user: Users.slug,
    importMap: { baseDir: path.resolve(dirname) },
    meta: { titleSuffix: '– Lernraum CMS' },
  },
  collections: [Users, LearningPaths],
  onInit: async (payload) => {
    const existing = await payload.count({ collection: 'learning-paths' })
    if (existing.totalDocs > 0) return

    await payload.create({
      collection: 'learning-paths',
      data: {
        title: 'Grundlagenfächer', category: 'foundations', order: 10,
        description: 'Das technische Fundament für Ausbildung, Berufsschule und alle weiteren Lernschritte.',
        modules: [
          { title: 'Netzwerkgrundlagen', label: 'Grundlagenfach', description: 'Netzwerkmodelle, Protokolle, IP-Adressierung und grundlegende Netzwerkdienste sicher verstehen.', href: '#kontakt' },
          { title: 'Hardwaregrundlagen', label: 'Grundlagenfach', description: 'Komponenten, Schnittstellen und das Zusammenspiel moderner Computersysteme kennenlernen.', href: '#kontakt' },
        ],
      },
    })
    await payload.create({
      collection: 'learning-paths',
      data: {
        title: 'Prüfungsvorbereitung', category: 'exam', order: 20,
        description: 'Gezielt vorbereiten, Wissen festigen und mit einem klaren Plan durch alle Prüfungsphasen gehen.',
        modules: [
          { title: 'Prüfungsvorbereitung Teil 1', label: 'Prüfungsbereich', description: 'Gemeinsame Kernqualifikationen strukturiert wiederholen und prüfungsnah trainieren.', href: '#kontakt' },
          { title: 'Prüfungsvorbereitung Abschlussprojekt', label: 'Projektarbeit', description: 'Von Projektantrag und Dokumentation bis zur Präsentation und zum Fachgespräch.', href: '#kontakt' },
          { title: 'Prüfungsvorbereitung Teil 2 – FISI', label: 'FISI', description: 'Fachrichtungsspezifische Aufgaben für angehende Fachinformatiker Systemintegration.', href: '#kontakt' },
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
