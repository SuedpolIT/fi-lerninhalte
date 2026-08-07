import { getLabUser } from '@/lib/labs/auth'
import { assessmentAccess, markAssessmentComplete, saveLatestAssessmentResult } from '@/lib/assessmentAccess'
import { assessments, isAssessmentPath } from '@/data/assessmentData'

type Context = { params: Promise<{ path: string }> }
type SubmittedAnswers = Record<string, number[] | string | number | undefined>

const sameSelection = (given: number[], correct: number[]) => given.length === correct.length && [...given].sort((a, b) => a - b).every((value, index) => value === [...correct].sort((a, b) => a - b)[index])
const numericValue = (value: string | number | undefined) => {
  if (typeof value === 'number') return value
  const match = String(value ?? '').replace(',', '.').match(/-?\d+(?:\.\d+)?/)
  return match ? Number(match[0]) : Number.NaN
}

export async function POST(request: Request, { params }: Context) {
  const user = await getLabUser(request.headers)
  if (!user) return Response.json({ error: 'Für die Lernerfolgskontrolle ist eine Anmeldung erforderlich.' }, { status: 401 })
  const { path } = await params
  if (!isAssessmentPath(path)) return Response.json({ error: 'Unbekannte Lernerfolgskontrolle.' }, { status: 404 })
  const access = await assessmentAccess(user.id, path)
  if (!access.unlocked) return Response.json({ error: 'Die vorherigen Lerninhalte sind noch nicht vollständig abgeschlossen.', missing: access.missing.length }, { status: 403 })
  const body = await request.json().catch(() => null) as { answers?: SubmittedAnswers } | null
  if (!body?.answers || typeof body.answers !== 'object') return Response.json({ error: 'Es wurden keine Antworten übermittelt.' }, { status: 400 })

  const assessment = assessments[path]
  let points = 0
  const total = assessment.questions.reduce((sum, question) => sum + (question.points ?? 1), 0)
  const details = assessment.questions.map((question) => {
    const given = body.answers?.[question.id]
    let correct = false
    let correctAnswer: string
    let givenAnswer: string
    if (question.type === 'choice') {
      const selection = Array.isArray(given) ? given.filter((value): value is number => Number.isInteger(value)) : []
      correct = sameSelection(selection, question.correct)
      correctAnswer = question.correct.map((index) => question.options[index]).join('; ')
      givenAnswer = selection.length ? selection.map((index) => question.options[index] ?? 'Unbekannte Auswahl').join('; ') : 'Keine Antwort'
    } else {
      const value = numericValue(typeof given === 'string' || typeof given === 'number' ? given : undefined)
      correct = Number.isFinite(value) && Math.abs(value - question.answer) <= (question.tolerance ?? 0)
      correctAnswer = `${question.answer.toLocaleString('de-DE')} ${question.unit}`
      givenAnswer = Number.isFinite(value) ? `${value.toLocaleString('de-DE')} ${question.unit}` : 'Keine gültige Zahl'
    }
    if (correct) points += question.points ?? 1
    return { id: question.id, correct, points: question.points ?? 1, givenAnswer, correctAnswer, explanation: question.explanation }
  })
  const percent = Math.round(points / total * 100)
  const passed = percent >= assessment.passingPercent
  await saveLatestAssessmentResult(user.id, path, assessment.title, points, total, percent, passed)
  if (passed) await markAssessmentComplete(user.id, path, assessment.title)
  return Response.json({ points, total, percent, passed, passingPercent: assessment.passingPercent, details })
}
