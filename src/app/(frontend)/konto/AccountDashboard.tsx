'use client'

import Link from 'next/link'
import { useMemo, useState } from 'react'
import { LogoutButton } from '@/app/(frontend)/labs/LogoutButton'
import { AccountSettingsForm } from './AccountSettingsForm'
import { ThemeToggle } from './ThemeToggle'

type PathView = {
  slug: string
  title: string
  kind: string
  baseHref: string
  lessons: { slug: string; title: string }[]
  completedSlugs: string[]
  latest?: { slug: string; title: string }
}
type ResultView = { key: string; title: string; href: string; points?: number; total: number; percent?: number; passed?: boolean; attemptedAt?: string }
type LearnerView = { id: number; email: string; paths: PathView[]; assessments: ResultView[] }

const dateTime = (value?: string) => value ? new Intl.DateTimeFormat('de-DE', { dateStyle: 'medium', timeStyle: 'short', timeZone: 'Europe/Berlin' }).format(new Date(value)) : 'Noch kein Versuch'
const pathPercent = (path: PathView) => path.lessons.length ? Math.round(path.completedSlugs.length / path.lessons.length * 100) : 0
const learnerPercent = (learner: LearnerView) => {
  const completed = learner.paths.reduce((sum, path) => sum + path.completedSlugs.length, 0)
  const total = learner.paths.reduce((sum, path) => sum + path.lessons.length, 0)
  return total ? Math.round(completed / total * 100) : 0
}
const learnerGrade = (learner: LearnerView) => {
  const completed = learner.assessments.filter((assessment) => assessment.percent !== undefined)
  if (!completed.length) return null
  const percent = completed.reduce((sum, assessment) => sum + (assessment.percent ?? 0), 0) / completed.length
  if (percent >= 92) return { grade: '1', label: 'sehr gut', percent: Math.round(percent) }
  if (percent >= 81) return { grade: '2', label: 'gut', percent: Math.round(percent) }
  if (percent >= 67) return { grade: '3', label: 'befriedigend', percent: Math.round(percent) }
  if (percent >= 50) return { grade: '4', label: 'ausreichend', percent: Math.round(percent) }
  if (percent >= 30) return { grade: '5', label: 'mangelhaft', percent: Math.round(percent) }
  return { grade: '6', label: 'ungenügend', percent: Math.round(percent) }
}

export function AccountDashboard({ email, instructor, paths, assessments, learners }: { email: string; instructor: boolean; paths: PathView[]; assessments: ResultView[]; learners: LearnerView[] }) {
  const [active, setActive] = useState('overview')
  const tabs = [
    { id: 'overview', label: 'Übersicht' },
    { id: 'learning', label: 'Lernfortschritt' },
    { id: 'assessments', label: 'Testergebnisse' },
    ...(instructor ? [{ id: 'learners', label: 'Azubi-Verwaltung' }] : []),
    { id: 'settings', label: 'Einstellungen' },
  ]
  const completed = paths.reduce((sum, path) => sum + path.completedSlugs.length, 0)
  const total = paths.reduce((sum, path) => sum + path.lessons.length, 0)
  const latestResult = assessments.filter((entry) => entry.attemptedAt).sort((a, b) => (b.attemptedAt ?? '').localeCompare(a.attemptedAt ?? ''))[0]

  return <div className="account-tabs-shell">
    <nav className="account-tabs" role="tablist" aria-label="Mein Bereich">
      {tabs.map((tab) => <button key={tab.id} id={`tab-${tab.id}`} role="tab" aria-selected={active === tab.id} aria-controls={`panel-${tab.id}`} className={active === tab.id ? 'is-active' : ''} onClick={() => setActive(tab.id)}>{tab.label}</button>)}
    </nav>

    <section className="account-tab-panel" id="panel-overview" role="tabpanel" aria-labelledby="tab-overview" hidden={active !== 'overview'}>
      <div className="account-summary-grid">
        <article><span>Lernfortschritt</span><strong>{total ? Math.round(completed / total * 100) : 0}%</strong><p>{completed} von {total} Lernseiten abgeschlossen</p></article>
        <article><span>Letztes Testergebnis</span><strong>{latestResult?.percent !== undefined ? `${latestResult.percent}%` : '–'}</strong><p>{latestResult ? `${latestResult.title} · ${dateTime(latestResult.attemptedAt)}` : 'Noch keine Lernerfolgskontrolle ausgewertet'}</p></article>
        <article><span>Accounttyp</span><strong>{instructor ? 'Dozent' : 'Azubi'}</strong><p>{instructor ? 'Azubi-Fortschritte können verwaltet werden.' : 'Dein persönlicher Lernbereich.'}</p></article>
      </div>
      <div className="section-heading account-overview-heading"><span className="section-kicker">Schnellzugriff</span><h2>Meine Lernpfade</h2></div>
      <div className="account-quick-paths">{paths.map((path) => <Link href={path.latest ? `${path.baseHref}/${path.latest.slug}` : path.baseHref} key={path.slug}><span>{path.kind}</span><strong>{path.title}</strong><small>{pathPercent(path)}% abgeschlossen</small></Link>)}</div>
    </section>

    <section className="account-tab-panel" id="panel-learning" role="tabpanel" aria-labelledby="tab-learning" hidden={active !== 'learning'}>
      <div className="section-heading"><span className="section-kicker">Lernfortschritt</span><h2>Meine Lernpfade</h2></div>
      <div className="progress-section">{paths.map((path) => <ProgressCard path={path} key={path.slug} />)}</div>
    </section>

    <section className="account-tab-panel" id="panel-assessments" role="tabpanel" aria-labelledby="tab-assessments" hidden={active !== 'assessments'}>
      <div className="section-heading"><span className="section-kicker">Lernerfolgskontrollen</span><h2>Meine letzten Testergebnisse</h2></div>
      <div className="account-assessment-grid">{assessments.map((result) => <AssessmentCard result={result} key={result.key} />)}</div>
    </section>

    {instructor && <section className="account-tab-panel" id="panel-learners" role="tabpanel" aria-labelledby="tab-learners" hidden={active !== 'learners'}>
      <InstructorPanel initialLearners={learners} />
    </section>}

    <section className="account-tab-panel" id="panel-settings" role="tabpanel" aria-labelledby="tab-settings" hidden={active !== 'settings'}>
      <div className="section-heading"><span className="section-kicker">Einstellungen</span><h2>Darstellung und Account</h2></div>
      <div className="account-settings-grid"><section className="account-settings"><ThemeToggle /></section><section className="account-settings"><span className="section-kicker">Account</span><h2>Account verwalten</h2><p>Änderungen werden erst nach Bestätigung mit dem aktuellen Passwort gespeichert.</p><AccountSettingsForm initialEmail={email} /><LogoutButton /></section></div>
    </section>
  </div>
}

function ProgressCard({ path }: { path: PathView }) {
  const percent = pathPercent(path)
  return <article className="progress-card"><header><div><span>{path.kind}</span><h2>{path.title}</h2></div><strong>{percent}%</strong></header><div className="progress-large-track"><span style={{ width: `${percent}%` }} /></div><p>{path.completedSlugs.length} von {path.lessons.length} Lernseiten abgeschlossen</p><div className="progress-card-actions">{path.latest ? <Link className="button button-primary" href={`${path.baseHref}/${path.latest.slug}`}>Weiterlernen: {path.latest.title}</Link> : <Link className="button button-primary" href={path.baseHref}>Lernpfad beginnen</Link>}<Link className="button button-secondary" href={path.baseHref}>Alle Inhalte</Link></div></article>
}

function AssessmentCard({ result }: { result: ResultView }) {
  return <article className={`account-assessment-card${result.passed ? ' is-passed' : result.percent !== undefined ? ' is-failed' : ''}`}><header><div><span>{result.key.includes('simulation') ? 'Prüfungsvorbereitung Teil 1' : result.key === 'hardwaregrundlagen' ? 'Hardwaregrundlagen' : 'Netzwerkgrundlagen'}</span><h3>{result.key.includes('simulation') ? 'Prüfungssimulation' : 'Lernerfolgskontrolle'}</h3></div>{result.percent !== undefined && <strong>{result.percent}%</strong>}</header>{result.percent !== undefined ? <><div className="assessment-result-line"><span>{result.points} von {result.total} Punkten</span><b>{result.passed ? 'Bestanden' : 'Noch nicht bestanden'}</b></div><p>Letzter Versuch: {dateTime(result.attemptedAt)}</p></> : <p>Für diesen Lernpfad wurde noch kein Test ausgewertet.</p>}<Link className="button button-secondary" href={result.href}>{result.percent !== undefined ? 'Test erneut öffnen' : 'Zum Test'}</Link></article>
}

function InstructorPanel({ initialLearners }: { initialLearners: LearnerView[] }) {
  const [learners, setLearners] = useState(initialLearners)
  const [selectedId, setSelectedId] = useState(initialLearners[0]?.id)
  const [status, setStatus] = useState('')
  const [view, setView] = useState<'overview' | 'detail'>('overview')
  const [pageSize, setPageSize] = useState(25)
  const [page, setPage] = useState(1)
  const selected = useMemo(() => learners.find((learner) => learner.id === selectedId), [learners, selectedId])
  const pageCount = Math.max(1, Math.ceil(learners.length / pageSize))
  const visibleLearners = learners.slice((page - 1) * pageSize, page * pageSize)

  async function updateProgress(pathSlug: string, lessonSlug: string, completed: boolean) {
    if (!selected) return
    setStatus('Änderung wird gespeichert …')
    const response = await fetch('/api/instructor-progress', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ action: 'progress', learnerId: selected.id, path: pathSlug, slug: lessonSlug, completed }) })
    const data = await response.json()
    if (!response.ok) return setStatus(data.error ?? 'Änderung konnte nicht gespeichert werden.')
    setLearners((current) => current.map((learner) => learner.id !== selected.id ? learner : { ...learner, paths: learner.paths.map((path) => path.slug !== pathSlug ? path : { ...path, completedSlugs: completed ? Array.from(new Set([...path.completedSlugs, lessonSlug])) : path.completedSlugs.filter((slug) => slug !== lessonSlug) }) }))
    setStatus('Lernfortschritt gespeichert.')
  }

  async function updateAssessment(key: string, points: number) {
    if (!selected) return
    setStatus('Testergebnis wird gespeichert …')
    const response = await fetch('/api/instructor-progress', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ action: 'assessment', learnerId: selected.id, assessmentKey: key, points }) })
    const data = await response.json()
    if (!response.ok) return setStatus(data.error ?? 'Testergebnis konnte nicht gespeichert werden.')
    setLearners((current) => current.map((learner) => learner.id !== selected.id ? learner : { ...learner, assessments: learner.assessments.map((entry) => entry.key !== key ? entry : { ...entry, ...data }), paths: learner.paths.map((path) => path.slug !== data.progressPath ? path : { ...path, completedSlugs: data.completed ? Array.from(new Set([...path.completedSlugs, data.lessonSlug])) : path.completedSlugs.filter((slug) => slug !== data.lessonSlug) }) }))
    setStatus('Testergebnis gespeichert.')
  }

  if (!initialLearners.length) return <div className="account-empty"><h2>Keine Azubi-Accounts vorhanden</h2><p>Sobald Lernendenkonten angelegt wurden, erscheinen sie hier.</p></div>
  return <><div className="section-heading"><span className="section-kicker">Nur für Dozenten</span><h2>Lern- und LEK-Fortschritt verwalten</h2><p>Behalte den Gesamtstand aller Azubis im Blick oder bearbeite ein einzelnes Lernkonto.</p></div>
    <nav className="instructor-view-tabs" aria-label="Ansicht der Azubi-Verwaltung">
      <button type="button" className={view === 'overview' ? 'is-active' : ''} onClick={() => setView('overview')}>Alle Azubis</button>
      <button type="button" className={view === 'detail' ? 'is-active' : ''} onClick={() => setView('detail')}>Einzelverwaltung</button>
    </nav>
    {view === 'overview' && <LearnerOverview learners={visibleLearners} total={learners.length} page={page} pageCount={pageCount} pageSize={pageSize} selectPageSize={(size) => { setPageSize(size); setPage(1) }} setPage={setPage} openLearner={(id) => { setSelectedId(id); setStatus(''); setView('detail') }} />}
    {view === 'detail' && <><label className="instructor-learner-select">Azubi auswählen<select value={selectedId} onChange={(event) => { setSelectedId(Number(event.target.value)); setStatus('') }}>{learners.map((learner) => <option value={learner.id} key={learner.id}>{learner.email}</option>)}</select></label>
    {status && <p className="instructor-save-status" role="status">{status}</p>}
    {selected && <div className="instructor-dashboard"><section><h3>Lernfortschritt</h3><div className="instructor-paths">{selected.paths.map((path) => <details key={path.slug}><summary><span><strong>{path.title}</strong><small>{path.completedSlugs.length} von {path.lessons.length} abgeschlossen</small></span><b>{pathPercent(path)}%</b></summary><div className="instructor-lessons">{path.lessons.map((lesson) => <label key={lesson.slug}><input type="checkbox" checked={path.completedSlugs.includes(lesson.slug)} onChange={(event) => void updateProgress(path.slug, lesson.slug, event.target.checked)} /><span>{lesson.title}</span></label>)}</div></details>)}</div></section>
      <section><h3>LEK- und Prüfungsergebnisse</h3><div className="instructor-assessments">{selected.assessments.map((result) => <InstructorAssessment result={result} save={updateAssessment} key={result.key} />)}</div></section></div>}</>}
  </>
}

function LearnerOverview({ learners, total, page, pageCount, pageSize, selectPageSize, setPage, openLearner }: { learners: LearnerView[]; total: number; page: number; pageCount: number; pageSize: number; selectPageSize: (size: number) => void; setPage: (page: number) => void; openLearner: (id: number) => void }) {
  const first = total ? (page - 1) * pageSize + 1 : 0
  const last = Math.min(page * pageSize, total)
  return <section className="learner-overview">
    <div className="learner-overview-toolbar"><p><strong>{total}</strong> Azubis · {first}–{last} werden angezeigt</p><label>Pro Seite<select value={pageSize} onChange={(event) => selectPageSize(Number(event.target.value))}><option value={25}>25</option><option value={50}>50</option></select></label></div>
    <div className="learner-table-wrap"><table><thead><tr><th>Azubi</th><th>Gesamtfortschritt</th><th>Gesamtnote</th><th><span className="sr-only">Aktion</span></th></tr></thead><tbody>{learners.map((learner) => {
      const percent = learnerPercent(learner)
      const grade = learnerGrade(learner)
      return <tr key={learner.id}><td data-label="Azubi"><strong>{learner.email}</strong></td><td data-label="Gesamtfortschritt"><div className="learner-progress"><div className="learner-progress-track" role="progressbar" aria-label={`Gesamtfortschritt von ${learner.email}`} aria-valuemin={0} aria-valuemax={100} aria-valuenow={percent}><span style={{ width: `${percent}%`, backgroundColor: `hsl(${percent * 1.2} 72% 43%)` }} /></div><b>{percent}%</b></div></td><td data-label="Gesamtnote">{grade ? <span className="learner-grade"><strong>{grade.grade}</strong><small>{grade.label} · Ø {grade.percent}%</small></span> : <strong className="learner-no-grade">/</strong>}</td><td><button type="button" onClick={() => openLearner(learner.id)}>Verwalten</button></td></tr>
    })}</tbody></table></div>
    {pageCount > 1 && <nav className="learner-pagination" aria-label="Seitennavigation"><button type="button" disabled={page === 1} onClick={() => setPage(page - 1)}>Zurück</button><span>Seite {page} von {pageCount}</span><button type="button" disabled={page === pageCount} onClick={() => setPage(page + 1)}>Weiter</button></nav>}
  </section>
}

function InstructorAssessment({ result, save }: { result: ResultView; save: (key: string, points: number) => Promise<void> }) {
  const [points, setPoints] = useState(String(result.points ?? 0))
  return <article><div><strong>{result.title}</strong><small>{result.percent !== undefined ? `${result.percent}% · ${result.passed ? 'Bestanden' : 'Nicht bestanden'} · ${dateTime(result.attemptedAt)}` : 'Noch kein Ergebnis'}</small></div><label><span>Punkte</span><input type="number" min="0" max={result.total} step="0.5" value={points} onChange={(event) => setPoints(event.target.value)} /><b>/ {result.total}</b></label><button type="button" onClick={() => void save(result.key, Number(points))}>Speichern</button></article>
}
