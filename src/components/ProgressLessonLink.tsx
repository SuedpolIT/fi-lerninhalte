'use client'

import Link from 'next/link'
import { createContext, ReactNode, useContext, useEffect, useMemo, useState } from 'react'

type LearningPath = 'hardwaregrundlagen' | 'netzwerkgrundlagen' | 'datenbanken' | 'pruefungsvorbereitung-teil-1'
type RecordItem = { slug: string; completed: boolean }

const CompletedLessonsContext = createContext<Set<string> | null>(null)

export function LessonProgressProvider({ learningPath, children }: { learningPath: LearningPath; children: ReactNode }) {
  const [records, setRecords] = useState<RecordItem[]>([])

  useEffect(() => {
    let active = true
    fetch(`/api/progress?path=${learningPath}`)
      .then(async (response) => response.ok ? (await response.json()).records as RecordItem[] : [])
      .then((items) => { if (active) setRecords(items) })
      .catch(() => { if (active) setRecords([]) })
    return () => { active = false }
  }, [learningPath])

  const completed = useMemo(() => new Set(records.filter((record) => record.completed).map((record) => record.slug)), [records])
  return <CompletedLessonsContext.Provider value={completed}>{children}</CompletedLessonsContext.Provider>
}

type LessonLinkProps = {
  href: string
  slug: string
  number: string
  title: string
  group?: string | null
}

export function ProgressLessonLink({ href, slug, number, title, group }: LessonLinkProps) {
  const completed = useContext(CompletedLessonsContext)?.has(slug) ?? false
  return <Link className={completed ? 'lesson-completed' : undefined} href={href} aria-label={`${number} ${title}${completed ? ', abgeschlossen' : ''}`}>
    <span className="lesson-number">{number}</span>
    <div>{group && <small>{group}</small>}<strong>{title}</strong></div>
    {completed && <span className="lesson-completed-mark" aria-hidden="true">✓ Abgeschlossen</span>}
    <span className="lesson-arrow">→</span>
  </Link>
}
