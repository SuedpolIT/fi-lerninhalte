import config from '@payload-config'
import { getPayload, type Where } from 'payload'
import { hardwareLessons } from '@/data/hardwareStructure'
import { networkLessons } from '@/data/networkStructure'
import { databaseLessons } from '@/data/databaseStructure'
import { partOneChapters, systemIntegrationPartTwoChapters } from '@/data/examPreparationPaths'

const projectLessons = [{ slug: 'praktikum', title: 'Das Praktikum' }, { slug: 'projektantrag', title: 'Der Projektantrag' }, { slug: 'projektdurchfuehrung', title: 'Die Durchführung des Projekts' }, { slug: 'abschlussdokumentation', title: 'Die Abschlussdokumentation' }, { slug: 'abschlusspraesentation', title: 'Die Abschlusspräsentation' }, { slug: 'fachgespraech', title: 'Das Fachgespräch' }] as const
const catalogs = { hardwaregrundlagen: hardwareLessons, netzwerkgrundlagen: networkLessons, datenbanken: databaseLessons, 'pruefungsvorbereitung-teil-1': partOneChapters.filter((chapter) => chapter.slug !== 'pruefungssimulation'), 'pruefungsvorbereitung-teil-2-systemintegration': systemIntegrationPartTwoChapters, 'abschlussprojekt-systemintegration': projectLessons, 'abschlussprojekt-anwendungsentwicklung': projectLessons, 'abschlussprojekt-daten-und-prozessanalyse': projectLessons, 'abschlussprojekt-digitale-vernetzung': projectLessons } as const
type LearningPath = keyof typeof catalogs

async function currentUser(request: Request) {
  const payload = await getPayload({ config })
  const { user } = await payload.auth({ headers: request.headers })
  return { payload, user: user?.collection === 'users' ? user : null }
}

export async function GET(request: Request) {
  const { payload, user } = await currentUser(request)
  if (!user) return Response.json({ authenticated: false, records: [] }, { status: 401 })
  const path = new URL(request.url).searchParams.get('path')
  if (path && !(path in catalogs)) return Response.json({ error: 'Unbekannter Lernpfad' }, { status: 400 })
  const where: Where = path
    ? { and: [{ user: { equals: user.id } }, { learningPath: { equals: path } }] }
    : { user: { equals: user.id } }
  const result = await payload.find({ collection: 'lesson-progress', where, limit: 1000, sort: '-lastVisitedAt', overrideAccess: true })
  return Response.json({ authenticated: true, records: result.docs.map((record) => ({
    path: record.learningPath, slug: record.lessonSlug, title: record.lessonTitle,
    completed: Boolean(record.completed), lastVisitedAt: record.lastVisitedAt,
  })) })
}

export async function POST(request: Request) {
  const { payload, user } = await currentUser(request)
  if (!user) return Response.json({ authenticated: false }, { status: 401 })
  const body = await request.json().catch(() => null) as { path?: string; slug?: string; completed?: boolean } | null
  if (!body?.path || !body.slug || !(body.path in catalogs)) return Response.json({ error: 'Ungültige Lernseite' }, { status: 400 })
  const path = body.path as LearningPath
  const lesson = catalogs[path].find((entry) => entry.slug === body.slug)
  if (!lesson) return Response.json({ error: 'Lernseite nicht gefunden' }, { status: 404 })
  const uniqueKey = `${user.id}:${path}:${lesson.slug}`
  const existing = await payload.find({ collection: 'lesson-progress', where: { uniqueKey: { equals: uniqueKey } }, limit: 1, overrideAccess: true })
  const data = {
    user: user.id, learningPath: path, lessonSlug: lesson.slug, lessonTitle: lesson.title,
    completed: typeof body.completed === 'boolean' ? body.completed : Boolean(existing.docs[0]?.completed),
    lastVisitedAt: new Date().toISOString(), uniqueKey,
  }
  let record
  if (existing.docs[0]) {
    record = await payload.update({ collection: 'lesson-progress', id: existing.docs[0].id, data, overrideAccess: true })
  } else {
    try {
      record = await payload.create({ collection: 'lesson-progress', data, overrideAccess: true })
    } catch {
      // Zwei nahezu gleichzeitige Seitenaufrufe können denselben Datensatz anlegen wollen.
      // In diesem Fall den inzwischen vorhandenen Datensatz verwenden, statt HTTP 500 auszugeben.
      const concurrent = await payload.find({ collection: 'lesson-progress', where: { uniqueKey: { equals: uniqueKey } }, limit: 1, overrideAccess: true })
      if (!concurrent.docs[0]) return Response.json({ error: 'Fortschritt konnte nicht gespeichert werden.' }, { status: 500 })
      record = typeof body.completed === 'boolean'
        ? await payload.update({ collection: 'lesson-progress', id: concurrent.docs[0].id, data, overrideAccess: true })
        : concurrent.docs[0]
    }
  }
  return Response.json({ authenticated: true, record: { path, slug: lesson.slug, title: lesson.title, completed: Boolean(record.completed), lastVisitedAt: record.lastVisitedAt } })
}
