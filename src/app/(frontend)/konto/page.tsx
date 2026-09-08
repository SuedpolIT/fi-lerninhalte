import config from '@payload-config'
import { headers } from 'next/headers'
import { redirect } from 'next/navigation'
import { getPayload } from 'payload'
import { SiteHeader } from '@/components/SiteHeader'
import { accountAssessments, accountPaths } from '@/lib/accountCatalog'
import { getLabUser, isInstructor } from '@/lib/labs/auth'
import { AccountDashboard } from './AccountDashboard'

export const dynamic = 'force-dynamic'
export const metadata = { title: 'Mein Bereich | Lernraum' }

type ProgressDoc = { user: unknown; learningPath: string; lessonSlug: string; lessonTitle: string; completed?: boolean | null; lastVisitedAt: string }
type ResultDoc = { user: unknown; learningPath: string; points: number; total: number; percent: number; passed: boolean; attemptedAt: string }

function relationshipId(value: unknown) {
  if (typeof value === 'number') return value
  if (typeof value === 'string') return Number(value)
  if (value && typeof value === 'object' && 'id' in value) return Number((value as { id: number | string }).id)
  return NaN
}

function pathViews(progress: ProgressDoc[]) {
  return accountPaths.map((path) => {
    const records = progress.filter((record) => record.learningPath === path.slug)
    const completedSlugs = records.filter((record) => record.completed).map((record) => record.lessonSlug)
    const latest = records[0]
    return { ...path, completedSlugs, latest: latest ? { slug: latest.lessonSlug, title: latest.lessonTitle } : undefined }
  })
}

function assessmentViews(results: ResultDoc[]) {
  return accountAssessments.map((assessment) => {
    const result = results.find((entry) => entry.learningPath === assessment.key)
    return { ...assessment, ...(result ? { points: result.points, total: result.total, percent: result.percent, passed: result.passed, attemptedAt: result.attemptedAt } : {}) }
  })
}

export default async function AccountPage() {
  const user = await getLabUser(await headers())
  if (!user) redirect('/login?next=/konto')
  const payload = await getPayload({ config })
  const ownProgress = await payload.find({ collection: 'lesson-progress', where: { user: { equals: user.id } }, limit: 1000, sort: '-lastVisitedAt', overrideAccess: true })
  const ownResults = await payload.find({ collection: 'assessment-results', where: { user: { equals: user.id } }, limit: 100, sort: '-attemptedAt', overrideAccess: true })
  const instructor = isInstructor(user)
  let learners: { id: number; email: string; paths: ReturnType<typeof pathViews>; assessments: ReturnType<typeof assessmentViews> }[] = []

  if (instructor) {
    const [learnerResult, allProgress, allAssessments] = await Promise.all([
      payload.find({ collection: 'users', where: { role: { equals: 'learner' } }, limit: 2000, sort: 'email', overrideAccess: true }),
      payload.find({ collection: 'lesson-progress', limit: 250000, sort: '-lastVisitedAt', overrideAccess: true }),
      payload.find({ collection: 'assessment-results', limit: 20000, sort: '-attemptedAt', overrideAccess: true }),
    ])
    learners = learnerResult.docs.map((learner) => {
      const id = Number(learner.id)
      const learnerProgress = (allProgress.docs as ProgressDoc[]).filter((record) => relationshipId(record.user) === id)
      const learnerAssessments = (allAssessments.docs as ResultDoc[]).filter((record) => relationshipId(record.user) === id)
      return { id, email: learner.email, paths: pathViews(learnerProgress), assessments: assessmentViews(learnerAssessments) }
    })
  }

  return <><SiteHeader /><main>
    <section className="progress-hero"><div className="container"><span className="section-kicker">Persönlicher Bereich</span><h1>Mein Bereich</h1><p>{instructor ? 'Eigene Lernaktivitäten verwalten und die Fortschritte der Azubi-Accounts begleiten.' : 'Lernfortschritt verfolgen, Testergebnisse einsehen und Accountdaten verwalten.'}</p></div></section>
    <section className="account-dashboard container"><AccountDashboard email={user.email ?? ''} instructor={instructor} paths={pathViews(ownProgress.docs as ProgressDoc[])} assessments={assessmentViews(ownResults.docs as ResultDoc[])} learners={learners} /></section>
  </main></>
}
