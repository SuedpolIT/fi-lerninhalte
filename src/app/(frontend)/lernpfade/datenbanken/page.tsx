import Link from 'next/link'
import { Brand } from '@/components/Brand'
import { SiteHeader } from '@/components/SiteHeader'
import { databaseChapters, databaseLessons } from '@/data/databaseStructure'

export const metadata = { title: 'Datenbanken | Lernraum', description: 'Grundlagen zu relationalen Datenbanken, SQL, Modellierung und NoSQL' }

export default function DatabaseOverviewPage() {
  return <><SiteHeader /><main>
    <section className="course-hero"><div className="container"><nav className="breadcrumbs" aria-label="Brotkrümelnavigation"><Link href="/">Startseite</Link><span>/</span><span>Datenbanken</span></nav><span className="section-kicker">Grundlagenfach</span><h1>Datenbanken</h1><p>Von relationalen Grundlagen und SQL bis zu Modellierung, Integrität, Architektur und NoSQL.</p><div className="course-facts"><span><strong>{databaseChapters.length}</strong> Kapitel</span><span><strong>{databaseLessons.length}</strong> Lernseiten</span></div></div></section>
    <section className="section course-outline"><div className="container"><div className="section-heading"><span className="section-kicker">Lernpfad</span><h2>Kapitelübersicht</h2></div><div className="chapter-overview-grid">{databaseChapters.map((chapter) => <Link id={chapter.slug} href={`/lernpfade/datenbanken/kapitel/${chapter.slug}`} key={chapter.slug}><span>{String(chapter.order).padStart(2, '0')}</span><div><h2>{chapter.title}</h2><p>{chapter.lessons.length} Inhalt</p></div><strong aria-hidden="true">→</strong></Link>)}</div></div></section>
  </main><footer><div className="container footer-inner"><Brand light /><p>Datenbanken</p><Link href="/">Zur Startseite</Link></div></footer></>
}
