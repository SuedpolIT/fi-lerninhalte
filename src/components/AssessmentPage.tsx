import config from '@payload-config'
import Link from 'next/link'
import { headers } from 'next/headers'
import { getPayload } from 'payload'
import { AssessmentRunner } from '@/components/AssessmentRunner'
import { Brand } from '@/components/Brand'
import { SiteHeader } from '@/components/SiteHeader'
import { assessments, assessmentTotalPoints, publicAssessment, type AssessmentPath } from '@/data/assessmentData'
import { assessmentAccess } from '@/lib/assessmentAccess'
import { getLabUser } from '@/lib/labs/auth'

const labels: Record<AssessmentPath, string> = { hardwaregrundlagen: 'Hardwaregrundlagen', netzwerkgrundlagen: 'Netzwerkgrundlagen', 'pruefungsvorbereitung-teil-1-simulation-1': 'Prüfungsvorbereitung Teil 1' }

export async function AssessmentPage({ path, returnPath }: { path: AssessmentPath; returnPath?: string }) {
  const user = await getLabUser(await headers())
  const assessment = assessments[path]
  const totalPoints = assessmentTotalPoints(assessment)
  const testPath = returnPath ?? `/lernpfade/${path}/lernerfolgskontrolle`
  const simulation = path.startsWith('pruefungsvorbereitung-teil-1-simulation-')
  const overviewPath = simulation ? '/lernpfade/pruefungsvorbereitung-teil-1' : `/lernpfade/${path}`

  if (!user) {
    return <><SiteHeader /><main><section className="assessment-hero"><div className="container"><nav className="breadcrumbs"><Link href="/">Startseite</Link><span>/</span><Link href={overviewPath}>{labels[path]}</Link><span>/</span><span>{simulation ? 'Prüfungssimulation' : 'Lernerfolgskontrolle'}</span></nav><span className="section-kicker">Abschließendes Kapitel</span><h1>{assessment.title}</h1><p>{assessment.description}</p><div className="course-facts"><span><strong>{simulation ? 4 : assessment.questions.length}</strong> Aufgaben</span><span><strong>{assessment.durationMinutes}</strong> Minuten maximal</span><span><strong>{totalPoints}</strong> Punkte</span><span><strong>{assessment.passingPercent}%</strong> zum Bestehen</span></div></div></section><section className="section"><div className="container assessment-shell"><div className="assessment-locked assessment-login-required"><span aria-hidden="true">🔐</span><div><span className="section-kicker">Anmeldung erforderlich</span><h2>Melde dich an, um die {simulation ? 'Prüfungssimulation' : 'Lernerfolgskontrolle'} zu beginnen.</h2><p>Der Test wird erst freigeschaltet, wenn alle vorherigen Lerninhalte abgeschlossen sind. Nach der Anmeldung prüfen wir deinen gespeicherten Lernfortschritt automatisch.</p><Link className="button button-primary" href={`/login?next=${encodeURIComponent(testPath)}`}>Anmelden und Freigabe prüfen</Link></div></div></div></section></main><AssessmentFooter path={path} /></>
  }

  const access = await assessmentAccess(user.id, path)
  const payload = await getPayload({ config })
  const progressPath = simulation ? 'pruefungsvorbereitung-teil-1' : path
  const completionSlug = simulation ? 'pruefungssimulation' : 'lernerfolgskontrolle'
  const completion = await payload.find({ collection: 'lesson-progress', where: { and: [{ user: { equals: user.id } }, { learningPath: { equals: progressPath } }, { lessonSlug: { equals: completionSlug } }, { completed: { equals: true } }] }, limit: 1, overrideAccess: true })
  const completedBefore = completion.totalDocs > 0

  return <><SiteHeader /><main><section className="assessment-hero"><div className="container"><nav className="breadcrumbs"><Link href="/">Startseite</Link><span>/</span><Link href={overviewPath}>{labels[path]}</Link><span>/</span><span>{simulation ? 'Prüfungssimulation' : 'Lernerfolgskontrolle'}</span></nav><span className="section-kicker">Abschließendes Kapitel</span><h1>{assessment.title}</h1><p>{assessment.description}</p><div className="course-facts"><span><strong>{simulation ? 4 : assessment.questions.length}</strong> Aufgaben</span><span><strong>{assessment.durationMinutes}</strong> Minuten maximal</span><span><strong>{totalPoints}</strong> Punkte</span><span><strong>{assessment.passingPercent}%</strong> zum Bestehen</span>{completedBefore && <span><strong>✓</strong> bereits bestanden</span>}</div></div></section><section className="section"><div className="container assessment-shell">{access.unlocked ? <AssessmentRunner assessment={publicAssessment(assessment)} /> : <div className="assessment-locked"><span aria-hidden="true">🔒</span><div><span className="section-kicker">Noch nicht freigeschaltet</span><h2>Schließe zuerst alle vorherigen Lerninhalte ab.</h2><p>Für die {simulation ? 'Prüfungssimulation' : 'Lernerfolgskontrolle'} fehlen noch {access.missing.length} von {access.required.length} Lernseiten. Öffne die Kapitelübersicht, bearbeite die Inhalte und markiere jede Lernseite als abgeschlossen.</p><Link className="button button-primary" href={overviewPath}>Zur Kapitelübersicht</Link>{access.missing.length <= 8 && <ul>{access.missing.map((lesson) => <li key={lesson.slug}>{lesson.title}</li>)}</ul>}</div></div>}</div></section></main><AssessmentFooter path={path} /></>
}

function AssessmentFooter({ path }: { path: AssessmentPath }) {
  const overviewPath = path.startsWith('pruefungsvorbereitung-teil-1-simulation-') ? '/lernpfade/pruefungsvorbereitung-teil-1' : `/lernpfade/${path}`
  return <footer><div className="container footer-inner"><Brand href="/" light /><p>{labels[path]}</p><Link href={overviewPath}>Alle Kapitel</Link></div></footer>
}
