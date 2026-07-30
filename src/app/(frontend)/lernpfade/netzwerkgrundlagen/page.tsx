import Link from 'next/link'
import { Brand } from '@/components/Brand'
import { SiteHeader } from '@/components/SiteHeader'
import { networkChapters, networkLessons } from '@/data/networkStructure'
import { LessonProgressProvider, ProgressLessonLink } from '@/components/ProgressLessonLink'

const cleanTitle = (title: string) => title.replace(/^\d+(?:\.\d+)*\s*(?:[-–—]\s*)?/, '')
const number = (title: string, index: number) =>
  title.match(/^(\d+(?:\.\d+)*)/)?.[1] ?? String(index + 1).padStart(2, '0')

export const metadata = { title: 'Netzwerkgrundlagen | Lernraum', description: 'Lernpfad Netzwerkgrundlagen' }

export default async function NetworkOverviewPage() {
  return <>
    <SiteHeader />
    <main>
      <section className="course-hero"><div className="container"><nav className="breadcrumbs" aria-label="Brotkrümelnavigation"><Link href="/">Startseite</Link><span>/</span><span>Netzwerkgrundlagen</span></nav><span className="section-kicker">Grundlagenfach</span><h1>Netzwerkgrundlagen</h1><div className="course-facts"><span><strong>{networkChapters.length}</strong> Kapitel</span><span><strong>{networkLessons.length}</strong> Einzelseiten</span></div></div></section>
      <section className="section course-outline"><div className="container">
        <div className="section-heading"><span className="section-kicker">Lernpfad</span><h2>Kapitel und Inhalte</h2></div>
        <LessonProgressProvider learningPath="netzwerkgrundlagen"><div className="chapter-list">{networkChapters.map((chapter) => <section className="chapter" id={chapter.slug} key={chapter.slug}><header><span>{String(chapter.order).padStart(2, '0')}</span><div><h2>{chapter.title}</h2><small>{chapter.lessons.length} Inhalte</small></div></header><div className="lesson-list">{chapter.lessons.map((item, index) => <ProgressLessonLink href={`/lernpfade/netzwerkgrundlagen/${item.slug}`} slug={item.slug} number={number(item.title, index)} title={cleanTitle(item.title)} key={item.slug} />)}</div></section>)}</div></LessonProgressProvider>
      </div></section>
    </main>
    <footer><div className="container footer-inner"><Brand light /><p>Netzwerkgrundlagen</p><Link href="/">Zur Startseite</Link></div></footer>
  </>
}
