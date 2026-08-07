import config from '@payload-config'
import { getPayload } from 'payload'
import { hardwareLessons } from '@/data/hardwareStructure'
import { networkLessons } from '@/data/networkStructure'
import { partOneChapters } from '@/data/examPreparationPaths'
import type { AssessmentPath } from '@/data/assessmentData'

const catalogs = { hardwaregrundlagen: hardwareLessons, netzwerkgrundlagen: networkLessons, 'pruefungsvorbereitung-teil-1': partOneChapters.filter((chapter) => chapter.slug !== 'pruefungssimulation') }
type ProgressPath = keyof typeof catalogs
const accessCatalogPath = (path: AssessmentPath): ProgressPath => path === 'pruefungsvorbereitung-teil-1-simulation-1' ? 'pruefungsvorbereitung-teil-1' : path

export const assessmentLessonSlug = 'lernerfolgskontrolle'

export async function assessmentAccess(userId: number | string, path: AssessmentPath) {
  const payload = await getPayload({ config })
  const normalizedUserId = Number(userId)
  const catalogPath = accessCatalogPath(path)
  const required = catalogs[catalogPath].filter((lesson) => !('sourceType' in lesson) || lesson.sourceType !== 'Test')
  const result = await payload.find({ collection: 'lesson-progress', where: { and: [{ user: { equals: normalizedUserId } }, { learningPath: { equals: catalogPath } }, { completed: { equals: true } }] }, limit: 1000, overrideAccess: true })
  const completed = new Set(result.docs.map((record) => record.lessonSlug))
  const missing = required.filter((lesson) => !completed.has(lesson.slug))
  return { payload, required, missing, unlocked: missing.length === 0 }
}

export async function markAssessmentComplete(userId: number | string, path: AssessmentPath, title: string) {
  const payload = await getPayload({ config })
  const normalizedUserId = Number(userId)
  const progressPath = accessCatalogPath(path)
  const lessonSlug = path === 'pruefungsvorbereitung-teil-1-simulation-1' ? 'pruefungssimulation' : assessmentLessonSlug
  const uniqueKey = `${normalizedUserId}:${progressPath}:${lessonSlug}`
  const existing = await payload.find({ collection: 'lesson-progress', where: { uniqueKey: { equals: uniqueKey } }, limit: 1, overrideAccess: true })
  const data = { user: normalizedUserId, learningPath: progressPath, lessonSlug, lessonTitle: title, completed: true, lastVisitedAt: new Date().toISOString(), uniqueKey }
  if (existing.docs[0]) return payload.update({ collection: 'lesson-progress', id: existing.docs[0].id, data, overrideAccess: true })
  return payload.create({ collection: 'lesson-progress', data, overrideAccess: true })
}

export async function saveLatestAssessmentResult(userId: number | string, path: AssessmentPath, title: string, points: number, total: number, percent: number, passed: boolean) {
  const payload = await getPayload({ config })
  const normalizedUserId = Number(userId)
  const uniqueKey = `${normalizedUserId}:${path}`
  const existing = await payload.find({ collection: 'assessment-results', where: { uniqueKey: { equals: uniqueKey } }, limit: 1, overrideAccess: true })
  const data = { user: normalizedUserId, learningPath: path, assessmentTitle: title, points, total, percent, passed, attemptedAt: new Date().toISOString(), uniqueKey }
  if (existing.docs[0]) return payload.update({ collection: 'assessment-results', id: existing.docs[0].id, data, overrideAccess: true })
  return payload.create({ collection: 'assessment-results', data, overrideAccess: true })
}
