import type { Metadata } from 'next'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { Brand } from '@/components/Brand'
import { AssessmentPage } from '@/components/AssessmentPage'
import { SiteHeader } from '@/components/SiteHeader'
import { LessonProgressProvider, ProgressLessonLink } from '@/components/ProgressLessonLink'
import { networkChapters } from '@/data/networkStructure'

type Props = { params: Promise<{ chapter: string }> }
const cleanTitle = (title: string) => title.replace(/^\d+(?:\.\d+)*\s*(?:[-–—]\s*)?/, '')
const number = (title: string, index: number) => title.match(/^(\d+(?:\.\d+)*)/)?.[1] ?? String(index + 1).padStart(2, '0')

export function generateStaticParams() { return networkChapters.map((chapter) => ({ chapter: chapter.slug })) }
export async function generateMetadata({ params }: Props): Promise<Metadata> { const { chapter } = await params; const item = networkChapters.find((entry) => entry.slug === chapter); return { title: item ? `${item.title} | Netzwerkgrundlagen` : 'Kapitel nicht gefunden' } }

export default async function NetworkChapterPage({ params }: Props) {
  const { chapter: slug } = await params
  const chapter = networkChapters.find((item) => item.slug === slug)
  if (!chapter) notFound()
  if (slug === '8-lernerfolgskontrolle') return <AssessmentPage path="netzwerkgrundlagen" returnPath={`/lernpfade/netzwerkgrundlagen/kapitel/${slug}`} />
  return <><SiteHeader /><main><section className="course-hero"><div className="container"><nav className="breadcrumbs"><Link href="/">Startseite</Link><span>/</span><Link href="/lernpfade/netzwerkgrundlagen">Netzwerkgrundlagen</Link><span>/</span><span>{chapter.title}</span></nav><span className="section-kicker">Kapitel {String(chapter.order).padStart(2, '0')}</span><h1>{chapter.title}</h1><div className="course-facts"><span><strong>{chapter.lessons.length}</strong> Inhalte</span></div></div></section><section className="section course-outline"><div className="container"><div className="section-heading"><span className="section-kicker">Kapitelinhalte</span><h2>Lernseiten</h2></div><LessonProgressProvider learningPath="netzwerkgrundlagen"><div className="chapter lesson-chapter"><header><span>{String(chapter.order).padStart(2, '0')}</span><div><h2>{chapter.title}</h2><small>{chapter.lessons.length} Inhalte</small></div></header><div className="lesson-list">{chapter.lessons.map((lesson, index) => <ProgressLessonLink href={`/lernpfade/netzwerkgrundlagen/${lesson.slug}`} slug={lesson.slug} number={number(lesson.title, index)} title={cleanTitle(lesson.title)} key={lesson.slug} />)}</div></div></LessonProgressProvider></div></section></main><footer><div className="container footer-inner"><Brand href="/" light /><p>Netzwerkgrundlagen</p><Link href="/lernpfade/netzwerkgrundlagen">Alle Kapitel</Link></div></footer></>
}
