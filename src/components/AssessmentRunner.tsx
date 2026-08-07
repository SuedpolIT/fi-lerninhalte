'use client'

import { useEffect, useMemo, useRef, useState } from 'react'
import { assessmentTotalPoints, type PublicAssessment } from '@/data/assessmentData'

type Answers = Record<string, number[] | string>
type Result = { points: number; total: number; percent: number; passed: boolean; passingPercent: number; details: Array<{ id: string; correct: boolean; points: number; givenAnswer: string; correctAnswer: string; explanation: string }> }

const formatTime = (seconds: number) => `${String(Math.floor(seconds / 60)).padStart(2, '0')}:${String(seconds % 60).padStart(2, '0')}`

export function AssessmentRunner({ assessment }: { assessment: PublicAssessment }) {
  const simulation = Boolean(assessment.information)
  const totalPoints = assessmentTotalPoints(assessment)
  const [started, setStarted] = useState(false)
  const [remaining, setRemaining] = useState(assessment.durationMinutes * 60)
  const [answers, setAnswers] = useState<Answers>({})
  const [result, setResult] = useState<Result | null>(null)
  const [error, setError] = useState('')
  const [submitting, setSubmitting] = useState(false)
  const submitted = useRef(false)
  const answered = useMemo(() => assessment.questions.filter((question) => {
    const value = answers[question.id]
    return Array.isArray(value) ? value.length > 0 : typeof value === 'string' && value.trim().length > 0
  }).length, [answers, assessment.questions])

  useEffect(() => {
    if (!started || result || submitted.current) return
    const timer = window.setInterval(() => setRemaining((value) => Math.max(0, value - 1)), 1000)
    return () => window.clearInterval(timer)
  }, [started, result])

  async function submit(automatic = false) {
    if (submitted.current) return
    if (!automatic && !window.confirm(`Test jetzt abgeben? ${assessment.questions.length - answered} Aufgabe(n) sind noch unbeantwortet.`)) return
    submitted.current = true
    setSubmitting(true)
    setError('')
    try {
      const response = await fetch(`/api/assessments/${assessment.path}`, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ answers }) })
      const data = await response.json()
      if (!response.ok) throw new Error(data.error || 'Die Auswertung ist fehlgeschlagen.')
      setResult(data as Result)
      window.scrollTo({ top: 0, behavior: 'smooth' })
    } catch (submissionError) {
      submitted.current = false
      setError(submissionError instanceof Error ? submissionError.message : 'Die Auswertung ist fehlgeschlagen.')
    } finally {
      setSubmitting(false)
    }
  }

  useEffect(() => {
    if (started && remaining === 0 && !result && !submitted.current) void submit(true)
  // Die automatische Abgabe soll ausschließlich beim Erreichen von 00:00 ausgelöst werden.
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [remaining, started, result])

  function choose(questionId: string, option: number, multiple: boolean) {
    setAnswers((current) => {
      const previous = Array.isArray(current[questionId]) ? current[questionId] as number[] : []
      if (!multiple) return { ...current, [questionId]: [option] }
      return { ...current, [questionId]: previous.includes(option) ? previous.filter((value) => value !== option) : [...previous, option] }
    })
  }

  function restart() {
    submitted.current = false
    setStarted(false)
    setRemaining(assessment.durationMinutes * 60)
    setAnswers({})
    setResult(null)
    setError('')
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  if (!started) return <section className="assessment-start">
    <span className="section-kicker">Bereit zur {simulation ? 'Prüfungssimulation' : 'Lernerfolgskontrolle'}</span>
    <h2>{simulation ? '4 Aufgaben' : `${assessment.questions.length} Aufgaben`} · {totalPoints} Punkte · maximal {assessment.durationMinutes} Minuten</h2>
    {assessment.information && <AssessmentInformation information={assessment.information} />}
    <div className="assessment-rules"><div><strong>Aufgabenformat</strong><span>Multiple Choice und einzelne Rechenaufgaben</span></div><div><strong>Bestehensgrenze</strong><span>{assessment.passingPercent} Prozent</span></div><div><strong>Auswertung</strong><span>Direkt nach der Abgabe mit Erläuterungen</span></div></div>
    <ul><li>Bei Aufgaben mit dem Hinweis „Mehrere Antworten“ können mehrere Optionen korrekt sein.</li><li>Rechenergebnisse können mit Dezimalkomma oder Dezimalpunkt eingegeben werden.</li><li>Nach Ablauf der Zeit wird der aktuelle Stand automatisch abgegeben.</li><li>Ein nicht bestandener Test kann vollständig wiederholt werden.</li></ul>
    <button className="assessment-start-button" type="button" onClick={() => setStarted(true)}>Test starten</button>
  </section>

  if (result) {
    const detailById = new Map(result.details.map((detail) => [detail.id, detail]))
    return <section className="assessment-result">
      <div className={`assessment-score${result.passed ? ' is-passed' : ' is-failed'}`}><span>{result.passed ? 'Bestanden' : 'Noch nicht bestanden'}</span><strong>{result.percent}%</strong><p>{result.points} von {result.total} Punkten · erforderlich sind {result.passingPercent}%</p></div>
      <div className="assessment-review"><h2>Auswertung der Aufgaben</h2>{assessment.questions.map((question, index) => {
        const detail = detailById.get(question.id)
        if (!detail) return null
        return <article className={detail.correct ? 'is-correct' : 'is-wrong'} key={question.id}><header><span>{index + 1}</span><div><small>{question.chapter} · {detail.points} {detail.points === 1 ? 'Punkt' : 'Punkte'}</small><h3>{question.prompt}</h3></div><strong>{detail.correct ? `✓ ${detail.points} P.` : '✕ 0 P.'}</strong></header><dl><div><dt>Deine Antwort</dt><dd>{detail.givenAnswer}</dd></div>{!detail.correct && <div><dt>Richtige Antwort</dt><dd>{detail.correctAnswer}</dd></div>}<div><dt>Erklärung</dt><dd>{detail.explanation}</dd></div></dl></article>
      })}</div>
      <button className="assessment-restart" type="button" onClick={restart}>Test erneut durchführen</button>
    </section>
  }

  return <section className="assessment-running">
    <div className="assessment-toolbar"><div><span>Bearbeitet</span><strong>{answered} / {assessment.questions.length}</strong></div><div className={remaining <= 600 ? 'time-low' : ''}><span>Verbleibende Zeit</span><strong>{formatTime(remaining)}</strong></div><button type="button" disabled={submitting} onClick={() => void submit(false)}>{submitting ? 'Auswertung läuft …' : 'Test abgeben'}</button></div>
    {error && <p className="assessment-error" role="alert">{error}</p>}
    {assessment.information && <details className="assessment-information-compact"><summary>Informationssammlung anzeigen</summary><AssessmentInformation information={assessment.information} /></details>}
    <div className="assessment-questions">{assessment.questions.map((question, index) => <fieldset key={question.id}><legend><span>{String(index + 1).padStart(2, '0')}</span><div><small>{question.chapter} · {question.points} {question.points === 1 ? 'Punkt' : 'Punkte'}</small><strong>{question.prompt}</strong></div></legend>
      {question.type === 'choice' ? <><p className="assessment-question-hint">{question.multiple ? 'Mehrere Antworten können richtig sein.' : 'Genau eine Antwort ist richtig.'}</p><div className="assessment-options">{question.options.map((option, optionIndex) => { const selected = Array.isArray(answers[question.id]) && (answers[question.id] as number[]).includes(optionIndex); return <label className={selected ? 'is-selected' : ''} key={option}><input type={question.multiple ? 'checkbox' : 'radio'} name={question.id} checked={selected} onChange={() => choose(question.id, optionIndex, question.multiple)} /><span>{option}</span></label> })}</div></>
        : <label className="assessment-number"><span>Ergebnis</span><span><input type="text" inputMode="decimal" value={typeof answers[question.id] === 'string' ? answers[question.id] as string : ''} onChange={(event) => setAnswers((current) => ({ ...current, [question.id]: event.target.value }))} /><b>{question.unit}</b></span></label>}
    </fieldset>)}</div>
    <div className="assessment-submit"><p>{answered} von {assessment.questions.length} Aufgaben beantwortet</p><button type="button" disabled={submitting} onClick={() => void submit(false)}>{submitting ? 'Auswertung läuft …' : 'Test abgeben und auswerten'}</button></div>
  </section>
}

function AssessmentInformation({ information }: { information: NonNullable<PublicAssessment['information']> }) {
  const textSections = information.sections.filter((section) => !section.table)
  const tableSections = information.sections.filter((section) => section.table)
  const renderContent = (section: (typeof information.sections)[number]) => <>{section.paragraphs?.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}{section.bullets && <ul>{section.bullets.map((bullet) => <li key={bullet}>{bullet}</li>)}</ul>}</>

  return <section className="assessment-information"><span className="section-kicker">Informationssammlung</span><h3>{information.title}</h3><p>{information.intro}</p><div className="assessment-information-grid">{textSections.map((section) => <article key={section.heading}><h4>{section.heading}</h4>{renderContent(section)}</article>)}</div>{tableSections.length > 0 && <div className="assessment-information-tables">{tableSections.map((section) => <article key={section.heading}><h4>{section.heading}</h4>{renderContent(section)}<table><thead><tr>{section.table!.headers.map((header) => <th key={header}>{header}</th>)}</tr></thead><tbody>{section.table!.rows.map((row, rowIndex) => <tr key={rowIndex}>{row.map((cell, cellIndex) => <td key={`${cellIndex}-${cell}`}>{cell}</td>)}</tr>)}</tbody></table></article>)}</div>}</section>
}
