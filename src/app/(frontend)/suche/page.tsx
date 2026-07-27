import type { Metadata } from 'next'
import Link from 'next/link'
import { searchLearningContent } from '@/lib/contentSearch'
import { Brand } from '@/components/Brand'

export const metadata: Metadata = { title: 'Suche | Lernraum Fachinformatik', description: 'Lerninhalte und Themen in den Lernpfaden durchsuchen.' }
type Props = { searchParams: Promise<{ q?: string }> }

export default async function SearchPage({ searchParams }: Props) {
  const query = (await searchParams).q?.trim() || ''
  const results = searchLearningContent(query)
  return <>
    <div className="utility-bar"><div className="container"><span>Lernportal für angehende Fachinformatiker</span><a href="/admin">Administration</a></div></div>
    <header className="site-header"><div className="container header-inner"><Brand /><nav className="nav"><Link href="/">Startseite</Link><Link href="/lernpfade/hardwaregrundlagen">Lernpfade</Link><Link className="nav-cta" href="/admin">CMS öffnen</Link></nav></div></header>
    <main>
      <section className="search-hero"><div className="container search-container"><span className="section-kicker">Inhaltssuche</span><h1>Was möchtest du nachlesen?</h1>
        <form className="search-form" action="/suche" method="get" role="search"><label className="sr-only" htmlFor="content-search">Lerninhalte durchsuchen</label><input id="content-search" name="q" type="search" defaultValue={query} minLength={2} placeholder="Begriff eingeben, z. B. Transistor oder Tastatur" autoFocus/><button type="submit"><span aria-hidden="true">⌕</span> Suchen</button></form>
        <p className="search-hint">Durchsucht Titel, Kapitel und den vollständigen Text der vorhandenen Lerninhalte.</p>
      </div></section>
      <section className="search-results-section"><div className="container search-container">
        {query.length < 2 ? <div className="search-empty"><h2>Suche starten</h2><p>Gib mindestens zwei Zeichen ein.</p></div> : <><div className="search-summary"><h2>{results.length} {results.length === 1 ? 'Treffer' : 'Treffer'} für „{query}“</h2></div>
          {results.length ? <div className="search-results">{results.map((result) => <article className="search-result" key={result.path}><div className="search-result-meta"><span>Hardwaregrundlagen</span><span>·</span><span>{result.chapter}</span></div><h3><Link href={result.path}>{result.title}</Link></h3><p>{result.excerpt}</p><Link className="search-result-link" href={result.path}>Inhalt öffnen <span aria-hidden="true">→</span></Link></article>)}</div> : <div className="search-empty"><h2>Keine Übereinstimmung gefunden</h2><p>Versuche einen anderen oder allgemeineren Begriff.</p><Link href="/lernpfade/hardwaregrundlagen">Alle Inhalte ansehen</Link></div>}
        </>}
      </div></section>
    </main>
  </>
}
