'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { useEffect, useState } from 'react'

type Props = { learningPath: 'hardwaregrundlagen' | 'netzwerkgrundlagen' | 'datenbanken' | 'pruefungsvorbereitung-teil-1' | 'pruefungsvorbereitung-teil-2-systemintegration' | 'abschlussprojekt-systemintegration' | 'abschlussprojekt-anwendungsentwicklung' | 'abschlussprojekt-daten-und-prozessanalyse' | 'abschlussprojekt-digitale-vernetzung'; slug: string; title: string }

export const lessonProgressEvent = 'lesson-progress-updated'

export function LessonProgressControl({ learningPath, slug, title }: Props) {
  const pathname = usePathname()
  const [authenticated, setAuthenticated] = useState<boolean | null>(null)
  const [completed, setCompleted] = useState(false)
  const [pending, setPending] = useState(false)

  useEffect(() => {
    let active = true
    fetch('/api/progress', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ path: learningPath, slug }) })
      .then(async (response) => ({ ok: response.ok, data: await response.json() }))
      .then(({ ok, data }) => { if (active) { setAuthenticated(ok); if (ok) setCompleted(Boolean(data.record?.completed)) } })
      .catch(() => { if (active) setAuthenticated(false) })
    return () => { active = false }
  }, [learningPath, slug])

  useEffect(() => {
    function updateFromPage(event: Event) {
      const detail = (event as CustomEvent<{ learningPath: Props['learningPath']; slug: string; completed: boolean }>).detail
      if (detail?.learningPath === learningPath && detail.slug === slug) setCompleted(detail.completed)
    }
    window.addEventListener(lessonProgressEvent, updateFromPage)
    return () => window.removeEventListener(lessonProgressEvent, updateFromPage)
  }, [learningPath, slug])

  async function toggle() {
    setPending(true)
    const response = await fetch('/api/progress', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ path: learningPath, slug, completed: !completed }) })
    if (response.ok) {
      const data = await response.json()
      const nextCompleted = Boolean(data.record?.completed)
      setCompleted(nextCompleted)
      window.dispatchEvent(new CustomEvent(lessonProgressEvent, { detail: { learningPath, slug, completed: nextCompleted } }))
    }
    setPending(false)
  }

  if (authenticated === null) return <div className="lesson-progress-control is-loading">Fortschritt wird geladen …</div>
  if (!authenticated) return <div className="lesson-progress-control"><div><strong>Deinen Fortschritt speichern</strong><span>Melde dich an, um diese Lernseite abzuhaken und später weiterzulernen.</span></div><Link href={`/login?next=${encodeURIComponent(pathname)}`}>Anmelden</Link></div>
  return <div className={`lesson-progress-control${completed ? ' is-complete' : ''}`}><div><strong>{completed ? 'Lernseite abgeschlossen' : 'Aktuelle Lernseite'}</strong><span>{completed ? `${title} wurde deinem Fortschritt gutgeschrieben.` : 'Du kannst diese Seite jederzeit als abgeschlossen markieren.'}</span></div><button type="button" onClick={toggle} disabled={pending}>{pending ? 'Speichern …' : completed ? 'Als nicht abgeschlossen markieren' : 'Als abgeschlossen markieren ✓'}</button></div>
}
