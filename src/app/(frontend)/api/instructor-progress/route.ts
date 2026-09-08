import config from '@payload-config'
import { getPayload } from 'payload'
import { accountAssessment, accountPath } from '@/lib/accountCatalog'
import { getLabUser, isInstructor } from '@/lib/labs/auth'

async function instructorContext(request: Request) {
  const user = await getLabUser(request.headers)
  if (!user) return { error: Response.json({ error: 'Anmeldung erforderlich.' }, { status: 401 }) }
  if (!isInstructor(user)) return { error: Response.json({ error: 'Diese Funktion ist Dozenten vorbehalten.' }, { status: 403 }) }
  return { payload: await getPayload({ config }) }
}

async function learnerExists(payload: Awaited<ReturnType<typeof getPayload>>, id: number) {
  try {
    const learner = await payload.findByID({ collection: 'users', id, overrideAccess: true })
    return learner.role === 'learner' || !learner.role
  } catch { return false }
}

export async function POST(request: Request) {
  const context = await instructorContext(request)
  if ('error' in context) return context.error
  const body = await request.json().catch(() => null) as null | {
    action?: 'progress' | 'assessment'
    learnerId?: number
    path?: string
    slug?: string
    completed?: boolean
    assessmentKey?: string
    points?: number
  }
  const learnerId = Number(body?.learnerId)
  if (!Number.isInteger(learnerId) || !(await learnerExists(context.payload, learnerId))) return Response.json({ error: 'Azubi-Konto nicht gefunden.' }, { status: 404 })

  if (body?.action === 'progress') {
    const path = accountPath(body.path ?? '')
    const lesson = path?.lessons.find((entry) => entry.slug === body.slug)
    if (!path || !lesson || typeof body.completed !== 'boolean') return Response.json({ error: 'Ungültiger Lernfortschritt.' }, { status: 400 })
    const uniqueKey = `${learnerId}:${path.slug}:${lesson.slug}`
    const existing = await context.payload.find({ collection: 'lesson-progress', where: { uniqueKey: { equals: uniqueKey } }, limit: 1, overrideAccess: true })
    const data = { user: learnerId, learningPath: path.slug as 'hardwaregrundlagen', lessonSlug: lesson.slug, lessonTitle: lesson.title, completed: body.completed, lastVisitedAt: new Date().toISOString(), uniqueKey }
    const record = existing.docs[0]
      ? await context.payload.update({ collection: 'lesson-progress', id: existing.docs[0].id, data, overrideAccess: true })
      : await context.payload.create({ collection: 'lesson-progress', data, overrideAccess: true })
    return Response.json({ completed: Boolean(record.completed), path: path.slug, slug: lesson.slug })
  }

  if (body?.action === 'assessment') {
    const assessment = accountAssessment(body.assessmentKey ?? '')
    const points = Number(body.points)
    if (!assessment || !Number.isFinite(points) || points < 0 || points > assessment.total) return Response.json({ error: `Punktzahl muss zwischen 0 und ${assessment?.total ?? 0} liegen.` }, { status: 400 })
    const roundedPoints = Math.round(points * 100) / 100
    const percent = Math.round(roundedPoints / assessment.total * 100)
    const passed = percent >= assessment.passingPercent
    const uniqueKey = `${learnerId}:${assessment.key}`
    const existing = await context.payload.find({ collection: 'assessment-results', where: { uniqueKey: { equals: uniqueKey } }, limit: 1, overrideAccess: true })
    const data = { user: learnerId, learningPath: assessment.key, assessmentTitle: assessment.title, points: roundedPoints, total: assessment.total, percent, passed, attemptedAt: new Date().toISOString(), uniqueKey }
    const record = existing.docs[0]
      ? await context.payload.update({ collection: 'assessment-results', id: existing.docs[0].id, data, overrideAccess: true })
      : await context.payload.create({ collection: 'assessment-results', data, overrideAccess: true })
    const progressPath = assessment.key === 'pruefungsvorbereitung-teil-1-simulation-1' ? 'pruefungsvorbereitung-teil-1' : assessment.key
    const lessonSlug = assessment.key === 'pruefungsvorbereitung-teil-1-simulation-1' ? 'pruefungssimulation' : 'lernerfolgskontrolle'
    const progressKey = `${learnerId}:${progressPath}:${lessonSlug}`
    const progressExisting = await context.payload.find({ collection: 'lesson-progress', where: { uniqueKey: { equals: progressKey } }, limit: 1, overrideAccess: true })
    const progressData = { user: learnerId, learningPath: progressPath as 'hardwaregrundlagen', lessonSlug, lessonTitle: assessment.title, completed: passed, lastVisitedAt: new Date().toISOString(), uniqueKey: progressKey }
    if (progressExisting.docs[0]) await context.payload.update({ collection: 'lesson-progress', id: progressExisting.docs[0].id, data: progressData, overrideAccess: true })
    else await context.payload.create({ collection: 'lesson-progress', data: progressData, overrideAccess: true })
    return Response.json({ key: assessment.key, points: record.points, total: record.total, percent: record.percent, passed: record.passed, attemptedAt: record.attemptedAt, progressPath, lessonSlug, completed: passed })
  }

  return Response.json({ error: 'Unbekannte Aktion.' }, { status: 400 })
}
