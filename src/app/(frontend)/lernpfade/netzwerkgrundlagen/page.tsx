import Link from 'next/link'
import { Brand } from '@/components/Brand'
import { SiteHeader } from '@/components/SiteHeader'
import { networkChapters, networkLessons } from '@/data/networkStructure'

export const metadata = { title: 'Netzwerkgrundlagen | Lernraum', description: 'Lernpfad Netzwerkgrundlagen' }

export default async function NetworkOverviewPage() {
  return <>
    <SiteHeader />
    <main>
      <section className="course-hero"><div className="container"><nav className="breadcrumbs" aria-label="Brotkrümelnavigation"><Link href="/">Startseite</Link><span>/</span><span>Netzwerkgrundlagen</span></nav><span className="section-kicker">Grundlagenfach</span><h1>Netzwerkgrundlagen</h1><div className="course-facts"><span><strong>{networkChapters.length}</strong> Kapitel</span><span><strong>{networkLessons.length}</strong> Einzelseiten</span></div></div></section>
      <section className="section course-outline"><div className="container">
        <div className="section-heading"><span className="section-kicker">Lernpfad</span><h2>Kapitelübersicht</h2></div>
        <div className="chapter-overview-grid">{networkChapters.map((chapter) => <Link id={chapter.slug} href={`/lernpfade/netzwerkgrundlagen/kapitel/${chapter.slug}`} key={chapter.slug}><span>{String(chapter.order).padStart(2, '0')}</span><div><small>Kapitel {String(chapter.order).padStart(2, '0')}</small><h2>{chapter.title}</h2><p>{chapter.lessons.length} Inhalte</p></div><strong aria-hidden="true">→</strong></Link>)}</div>
      </div></section>
    </main>
    <footer><div className="container footer-inner"><Brand light /><p>Netzwerkgrundlagen</p><Link href="/">Zur Startseite</Link></div></footer>
  </>
}
