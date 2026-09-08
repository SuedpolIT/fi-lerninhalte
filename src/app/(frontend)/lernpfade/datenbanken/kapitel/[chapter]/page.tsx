import Link from 'next/link'
import { notFound } from 'next/navigation'
import { Brand } from '@/components/Brand'
import { SiteHeader } from '@/components/SiteHeader'
import { LessonProgressProvider, ProgressLessonLink } from '@/components/ProgressLessonLink'
import { databaseChapters } from '@/data/databaseStructure'

type Props = { params: Promise<{ chapter: string }> }
const cleanTitle = (title: string) => title.replace(/^\d+(?:\.\d+)*\s*(?:[-–—]\s*)?/, '')
export function generateStaticParams() { return databaseChapters.map((chapter) => ({ chapter: chapter.slug })) }

export default async function DatabaseChapterPage({ params }: Props) {
  const { chapter: slug } = await params
  const chapter = databaseChapters.find((item) => item.slug === slug)
  if (!chapter) notFound()
  return <><SiteHeader /><main><section className="course-hero"><div className="container"><nav className="breadcrumbs"><Link href="/">Startseite</Link><span>/</span><Link href="/lernpfade/datenbanken">Datenbanken</Link><span>/</span><span>{chapter.title}</span></nav><span className="section-kicker">Kapitel {String(chapter.order).padStart(2, '0')}</span><h1>{chapter.title}</h1></div></section><section className="section course-outline"><div className="container"><div className="section-heading"><span className="section-kicker">Kapitelinhalt</span><h2>Lernseite</h2></div><LessonProgressProvider learningPath="datenbanken"><div className="chapter lesson-chapter"><header><span>{String(chapter.order).padStart(2, '0')}</span><div><h2>{chapter.title}</h2><small>{chapter.lessons.length} Inhalt</small></div></header><div className="lesson-list">{chapter.lessons.map((lesson) => <ProgressLessonLink href={`/lernpfade/datenbanken/${lesson.slug}`} slug={lesson.slug} number={`${chapter.order}.1`} title={cleanTitle(lesson.title)} key={lesson.slug} />)}</div></div></LessonProgressProvider></div></section></main><footer><div className="container footer-inner"><Brand href="/" light /><p>Datenbanken</p><Link href="/lernpfade/datenbanken">Alle Kapitel</Link></div></footer></>
}
