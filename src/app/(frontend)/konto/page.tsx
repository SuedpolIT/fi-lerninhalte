import config from '@payload-config'
import Link from 'next/link'
import { headers } from 'next/headers'
import { redirect } from 'next/navigation'
import { getPayload } from 'payload'
import { SiteHeader } from '@/components/SiteHeader'
import { hardwareLessons } from '@/data/hardwareStructure'
import { networkLessons } from '@/data/networkStructure'
import { partOneChapters } from '@/data/examPreparationPaths'
import { getLabUser } from '@/lib/labs/auth'
import { LogoutButton } from '@/app/(frontend)/labs/LogoutButton'
import { AccountSettingsForm } from './AccountSettingsForm'
import { ThemeToggle } from './ThemeToggle'

export const dynamic = 'force-dynamic'
export const metadata = { title: 'Mein Bereich | Lernraum' }

export default async function AccountPage() {
  const user = await getLabUser(await headers())
  if (!user) redirect('/login?next=/konto')
  const payload = await getPayload({ config })
  const result = await payload.find({ collection: 'lesson-progress', where: { user: { equals: user.id } }, limit: 1000, sort: '-lastVisitedAt', overrideAccess: true })
  const assessmentResults = await payload.find({ collection: 'assessment-results', where: { user: { equals: user.id } }, limit: 10, sort: '-attemptedAt', overrideAccess: true })
  const paths = [
    { slug: 'hardwaregrundlagen', assessmentKey: 'hardwaregrundlagen', title: 'Hardwaregrundlagen', kind: 'Grundlagenfach', lessons: hardwareLessons, baseHref: '/lernpfade/hardwaregrundlagen', assessmentHref: '/lernpfade/hardwaregrundlagen/lernerfolgskontrolle' },
    { slug: 'netzwerkgrundlagen', assessmentKey: 'netzwerkgrundlagen', title: 'Netzwerkgrundlagen', kind: 'Grundlagenfach', lessons: networkLessons, baseHref: '/lernpfade/netzwerkgrundlagen', assessmentHref: '/lernpfade/netzwerkgrundlagen/lernerfolgskontrolle' },
    { slug: 'pruefungsvorbereitung-teil-1', assessmentKey: 'pruefungsvorbereitung-teil-1-simulation-1', title: 'Prüfungsvorbereitung Teil 1', kind: 'Prüfungsvorbereitung', lessons: partOneChapters.filter((chapter) => chapter.slug !== 'pruefungssimulation'), baseHref: '/lernpfade/pruefungsvorbereitung-teil-1', assessmentHref: '/lernpfade/pruefungsvorbereitung-teil-1/pruefungssimulation/simulation-1' },
  ] as const

  return <>
    <SiteHeader />
    <main>
      <section className="progress-hero"><div className="container"><span className="section-kicker">Persönlicher Bereich</span><h1>Mein Bereich</h1><p>Lernfortschritt verfolgen, zuletzt bearbeitete Inhalte wiederaufnehmen und Accountdaten verwalten.</p></div></section>
      <section className="account-dashboard container">
        <div className="account-main">
          <div className="section-heading"><span className="section-kicker">Lernfortschritt</span><h2>Meine Lernpfade</h2></div>
          <div className="progress-section">{paths.map((path) => {
            const records = result.docs.filter((record) => record.learningPath === path.slug)
            const completedSlugs = new Set(records.filter((record) => record.completed).map((record) => record.lessonSlug))
            const completed = path.lessons.filter((lesson) => completedSlugs.has(lesson.slug)).length
            const percent = path.lessons.length ? Math.round(completed / path.lessons.length * 100) : 0
            const latest = records[0]
            return <article className="progress-card" key={path.slug}><header><div><span>{path.kind}</span><h2>{path.title}</h2></div><strong>{percent}%</strong></header><div className="progress-large-track"><span style={{ width: `${percent}%` }} /></div><p>{completed} von {path.lessons.length} Lernseiten abgeschlossen</p><div className="progress-card-actions">{latest ? <Link className="button button-primary" href={`${path.baseHref}/${latest.lessonSlug}`}>Weiterlernen: {latest.lessonTitle}</Link> : <Link className="button button-primary" href={path.baseHref}>Lernpfad beginnen</Link>}<Link className="button button-secondary" href={path.baseHref}>Alle Inhalte</Link></div></article>
          })}</div>
          <section className="account-assessment-section"><div className="section-heading"><span className="section-kicker">Lernerfolgskontrollen</span><h2>Meine letzten Testergebnisse</h2></div><div className="account-assessment-grid">{paths.map((path) => {
            const testResult = assessmentResults.docs.find((entry) => entry.learningPath === path.assessmentKey)
            const testHref = path.assessmentHref
            const simulation = path.slug === 'pruefungsvorbereitung-teil-1'
            return <article className={`account-assessment-card${testResult?.passed ? ' is-passed' : testResult ? ' is-failed' : ''}`} key={path.slug}><header><div><span>{path.title}</span><h3>{simulation ? 'Prüfungssimulation' : 'Lernerfolgskontrolle'}</h3></div>{testResult && <strong>{testResult.percent}%</strong>}</header>{testResult ? <><div className="assessment-result-line"><span>{testResult.points} von {testResult.total} Punkten</span><b>{testResult.passed ? 'Bestanden' : 'Noch nicht bestanden'}</b></div><p>Letzter Versuch: {new Intl.DateTimeFormat('de-DE', { dateStyle: 'medium', timeStyle: 'short', timeZone: 'Europe/Berlin' }).format(new Date(testResult.attemptedAt))}</p><Link className="button button-secondary" href={testHref}>Test erneut öffnen</Link></> : <><p>Für diesen Lernpfad wurde noch kein Test ausgewertet.</p><Link className="button button-secondary" href={testHref}>Zum Test</Link></>}</article>
          })}</div></section>
        </div>
        <aside className="account-settings"><ThemeToggle /><div className="account-settings-divider" /><span className="section-kicker">Account</span><h2>Account verwalten</h2><p>Änderungen werden erst nach Bestätigung mit dem aktuellen Passwort gespeichert.</p><AccountSettingsForm initialEmail={user.email ?? ''} /><LogoutButton /></aside>
      </section>
    </main>
  </>
}
