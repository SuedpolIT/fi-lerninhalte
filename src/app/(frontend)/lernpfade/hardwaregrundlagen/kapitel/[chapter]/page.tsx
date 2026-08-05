import type { Metadata } from 'next'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { Brand } from '@/components/Brand'
import { AssessmentPage } from '@/components/AssessmentPage'
import { SiteHeader } from '@/components/SiteHeader'
import { LessonProgressProvider, ProgressLessonLink } from '@/components/ProgressLessonLink'
import { hardwareChapters } from '@/data/hardwareStructure'

type Props = { params: Promise<{ chapter: string }> }
const cleanTitle = (title: string) => title.replace(/^\d+(?:\.\d+)*\s*(?:[-–—]\s*)?/, '')
const number = (title: string, index: number) => title.match(/^(\d+(?:\.\d+)*)/)?.[1] ?? String(index + 1).padStart(2, '0')

export function generateStaticParams() { return hardwareChapters.map((chapter) => ({ chapter: chapter.slug })) }
export async function generateMetadata({ params }: Props): Promise<Metadata> { const { chapter } = await params; const item = hardwareChapters.find((entry) => entry.slug === chapter); return { title: item ? `${item.title} | Hardwaregrundlagen` : 'Kapitel nicht gefunden' } }

export default async function HardwareChapterPage({ params }: Props) {
  const { chapter: slug } = await params
  const chapter = hardwareChapters.find((item) => item.slug === slug)
  if (!chapter) notFound()
  if (slug === '15-lernerfolgskontrolle') return <AssessmentPage path="hardwaregrundlagen" returnPath={`/lernpfade/hardwaregrundlagen/kapitel/${slug}`} />
  return <><SiteHeader /><main><section className="course-hero"><div className="container"><nav className="breadcrumbs"><Link href="/">Startseite</Link><span>/</span><Link href="/lernpfade/hardwaregrundlagen">Hardwaregrundlagen</Link><span>/</span><span>{chapter.title}</span></nav><span className="section-kicker">Kapitel {String(chapter.order).padStart(2, '0')}</span><h1>{chapter.title}</h1><div className="course-facts"><span><strong>{chapter.lessons.length}</strong> Inhalte</span></div></div></section><section className="section course-outline"><div className="container"><div className="section-heading"><span className="section-kicker">Kapitelinhalte</span><h2>Lernseiten</h2></div><LessonProgressProvider learningPath="hardwaregrundlagen"><div className="chapter lesson-chapter"><header><span>{String(chapter.order).padStart(2, '0')}</span><div><h2>{chapter.title}</h2><small>{chapter.lessons.length} Inhalte</small></div></header><div className="lesson-list">{chapter.lessons.map((lesson, index) => <ProgressLessonLink href={`/lernpfade/hardwaregrundlagen/${lesson.slug}`} slug={lesson.slug} number={number(lesson.title, index)} title={cleanTitle(lesson.title)} group={lesson.group} key={lesson.slug} />)}</div></div></LessonProgressProvider></div></section></main><footer><div className="container footer-inner"><Brand href="/" light /><p>Hardwaregrundlagen</p><Link href="/lernpfade/hardwaregrundlagen">Alle Kapitel</Link></div></footer></>
}
