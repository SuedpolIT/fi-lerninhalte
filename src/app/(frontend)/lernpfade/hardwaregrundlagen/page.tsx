import Link from 'next/link'
import { hardwareChapters, hardwareLessons } from '@/data/hardwareStructure'

export const metadata = {
  title: 'Hardwaregrundlagen | Lernraum',
  description: 'Lernpfad Hardwaregrundlagen',
}

export default function HardwareOverviewPage() {
  return <>
    <div className="utility-bar"><div className="container"><span>Lernportal für angehende Fachinformatiker</span><a href="/admin">Administration</a></div></div>
    <header className="site-header"><div className="container header-inner"><Link className="brand" href="/"><span className="brand-symbol">FI</span><span><strong>Lernraum</strong><small>Fachinformatik</small></span></Link><nav className="nav"><Link href="/">Startseite</Link><Link className="nav-cta" href="/admin">CMS öffnen</Link></nav></div></header>
    <main>
      <section className="course-hero"><div className="container"><nav className="breadcrumbs" aria-label="Brotkrümelnavigation"><Link href="/">Startseite</Link><span>/</span><span>Hardwaregrundlagen</span></nav><span className="section-kicker">Grundlagenfach</span><h1>Hardwaregrundlagen</h1><div className="course-facts"><span><strong>{hardwareChapters.length}</strong> Kapitel</span><span><strong>{hardwareLessons.length}</strong> Einzelseiten</span></div></div></section>
      <section className="section course-outline"><div className="container"><div className="section-heading"><span className="section-kicker">Lernpfad</span><h2>Kapitel und Inhalte</h2></div><div className="chapter-list">{hardwareChapters.map((chapter) => <section className="chapter" id={chapter.slug} key={chapter.slug}><header><span>{String(chapter.order).padStart(2, '0')}</span><div><h2>{chapter.title}</h2><small>{chapter.lessons.length} Inhalte</small></div></header><div className="lesson-list">{chapter.lessons.map((lesson, index) => <Link href={`/lernpfade/hardwaregrundlagen/${lesson.slug}`} key={lesson.slug}><span className="lesson-number">{String(index + 1).padStart(2, '0')}</span><div>{lesson.group && <small>{lesson.group}</small>}<strong>{lesson.title}</strong></div><span className="source-badge">{lesson.sourceType}</span><span className="lesson-arrow">→</span></Link>)}</div></section>)}</div></div></section>
    </main>
    <footer><div className="container footer-inner"><Link className="brand brand-light" href="/"><span className="brand-symbol">FI</span><span><strong>Lernraum</strong><small>Fachinformatik</small></span></Link><p>Hardwaregrundlagen</p><Link href="/">Zur Startseite</Link></div></footer>
  </>
}
