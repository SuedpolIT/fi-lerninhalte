'use client'

import Link from 'next/link'
import { useRouter } from 'next/navigation'
import { useEffect, useState } from 'react'
import { lessonProgressEvent } from './LessonProgressControl'

type Props = {
  learningPath: 'hardwaregrundlagen' | 'netzwerkgrundlagen' | 'datenbanken' | 'pruefungsvorbereitung-teil-1' | 'pruefungsvorbereitung-teil-2-systemintegration' | 'abschlussprojekt-systemintegration' | 'abschlussprojekt-anwendungsentwicklung' | 'abschlussprojekt-daten-und-prozessanalyse' | 'abschlussprojekt-digitale-vernetzung'
  slug: string
  nextHref: string
  nextTitle: string
}

export function LessonCompleteNext({ learningPath, slug, nextHref, nextTitle }: Props) {
  const router = useRouter()
  const [authenticated, setAuthenticated] = useState<boolean | null>(null)
  const [pending, setPending] = useState(false)
  const [failed, setFailed] = useState(false)

  useEffect(() => {
    let active = true
    fetch('/api/progress', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ path: learningPath, slug }),
    })
      .then((response) => { if (active) setAuthenticated(response.ok) })
      .catch(() => { if (active) setAuthenticated(false) })
    return () => { active = false }
  }, [learningPath, slug])

  async function completeAndContinue() {
    setPending(true)
    setFailed(false)
    try {
      const response = await fetch('/api/progress', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ path: learningPath, slug, completed: true }),
      })
      if (!response.ok) throw new Error('Fortschritt konnte nicht gespeichert werden.')
      window.dispatchEvent(new CustomEvent(lessonProgressEvent, { detail: { learningPath, slug, completed: true } }))
      router.push(nextHref)
    } catch {
      setFailed(true)
      setPending(false)
    }
  }

  if (authenticated === null) {
    return <button className="lesson-complete-next" type="button" disabled><small>Fortschritt wird geladen …</small><span>{nextTitle}</span></button>
  }

  if (!authenticated) return <Link href={nextHref}><small>Weiter</small><span>{nextTitle}</span></Link>

  return <button className="lesson-complete-next" type="button" onClick={completeAndContinue} disabled={pending}>
    <small>{failed ? 'Speichern fehlgeschlagen – erneut versuchen' : pending ? 'Fortschritt wird gespeichert …' : 'Inhalt abschließen und Weiter'}</small>
    <span>{nextTitle}</span>
  </button>
}
