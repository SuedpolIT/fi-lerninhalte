import { hardwareContent } from '@/data/hardwareContent'
import { hardwareLessons } from '@/data/hardwareStructure'
import { networkLessons } from '@/data/networkStructure'
import { networkContent } from '@/data/networkContent'
import { databaseLessons } from '@/data/databaseStructure'
import { databaseContent } from '@/data/databaseContent'

export type SearchResult = { title: string; path: string; chapter: string; subject: string; excerpt: string }

const normalize = (value: string) => value.toLocaleLowerCase('de-DE').normalize('NFD').replace(/[\u0300-\u036f]/g, '')

const contentText = (slug: string, collection = hardwareContent) => {
  const content = collection[slug]
  if (!content) return ''
  return [content.intro, ...content.sections.flatMap((section) => [
    section.heading,
    ...(section.paragraphs || []),
    ...(section.bullets || []),
    ...(section.codeBlocks || []).flatMap((item) => [item.label, item.code]),
    ...(section.formulas || []).flatMap((item) => [item.label, item.formula, ...item.example]),
    ...(section.timeline || []).flatMap((entry) => [entry.label, entry.text]),
    ...(section.table?.headers || []),
    ...(section.table?.rows.flat() || []),
    section.image?.alt || '', section.image?.caption || '',
    ...(section.gallery || []).flatMap((image) => [image.alt, image.caption]),
  ])].filter(Boolean).join(' ')
}

const makeExcerpt = (text: string, terms: string[]) => {
  if (!text) return 'Diese Seite ist im Lernpfad angelegt; die inhaltliche Ausarbeitung steht noch aus.'
  const normalizedText = normalize(text)
  const positions = terms.map((term) => normalizedText.indexOf(term)).filter((position) => position >= 0)
  const position = positions.length ? Math.min(...positions) : 0
  const start = Math.max(0, position - 85)
  const end = Math.min(text.length, position + 190)
  return `${start > 0 ? '…' : ''}${text.slice(start, end).trim()}${end < text.length ? '…' : ''}`
}

export function searchLearningContent(query: string): SearchResult[] {
  const cleanQuery = query.trim()
  if (cleanQuery.length < 2) return []
  const normalizedQuery = normalize(cleanQuery)
  const terms = normalizedQuery.split(/\s+/).filter((term) => term.length > 1)

  const lessons = [
    ...hardwareLessons.map((item) => ({ ...item, subject: 'Hardwaregrundlagen', basePath: '/lernpfade/hardwaregrundlagen', body: contentText(item.slug) })),
    ...networkLessons.map((item) => ({ ...item, subject: 'Netzwerkgrundlagen', basePath: '/lernpfade/netzwerkgrundlagen', body: contentText(item.slug, networkContent) })),
    ...databaseLessons.map((item) => ({ ...item, subject: 'Datenbanken', basePath: '/lernpfade/datenbanken', body: contentText(item.slug, databaseContent) })),
  ]

  return lessons.map((lesson) => {
    const body = lesson.body
    const title = normalize(lesson.title)
    const chapter = normalize(lesson.chapter.title)
    const searchable = normalize(`${lesson.title} ${lesson.chapter.title} ${lesson.group || ''} ${body}`)
    if (!terms.every((term) => searchable.includes(term))) return null
    let score = searchable.includes(normalizedQuery) ? 20 : 0
    score += terms.reduce((total, term) => total + (title.includes(term) ? 8 : chapter.includes(term) ? 4 : 1), 0)
    return { score, title: lesson.title, chapter: lesson.chapter.title, subject: lesson.subject, path: `${lesson.basePath}/${lesson.slug}`, excerpt: makeExcerpt(body, terms) }
  }).filter((result): result is SearchResult & { score: number } => result !== null)
    .sort((a, b) => b.score - a.score || a.title.localeCompare(b.title, 'de'))
    .map(({ score: _score, ...result }) => result)
}
