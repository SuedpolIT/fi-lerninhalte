import Link from 'next/link'
import { headers } from 'next/headers'
import { Brand } from '@/components/Brand'
import { getLabUser } from '@/lib/labs/auth'

export async function SiteHeader() {
  const user = await getLabUser(await headers())

  return <>
    <div className="utility-bar"><div className="container"><span>Lernportal für angehende Fachinformatiker</span><Link href="/admin">Administration</Link></div></div>
    <header className="site-header">
      <div className="container header-inner">
        <Brand href="/#start" />
        <nav className="nav" aria-label="Hauptnavigation">
          <details className="nav-tools nav-learning-paths">
            <summary>Lernpfade <span aria-hidden="true">⌄</span></summary>
            <div className="nav-tools-menu nav-learning-menu">
              <strong>Grundlagenfächer</strong>
              <Link href="/lernpfade/netzwerkgrundlagen">Netzwerkgrundlagen</Link>
              <Link href="/lernpfade/hardwaregrundlagen">Hardwaregrundlagen</Link>
              <Link href="/lernpfade/datenbanken">Datenbanken</Link>
              <strong>Prüfungsvorbereitung</strong>
              <Link href="/lernpfade/pruefungsvorbereitung-teil-1">Schriftliche Abschlussprüfung Teil 1</Link>
              <Link href="/lernpfade/pruefungsvorbereitung-teil-2">Schriftliche Abschlussprüfung Teil 2</Link>
              <Link href="/lernpfade/abschlussprojekt">Abschlussprojekt, Präsentation und Fachgespräch</Link>
              <Link className="nav-tools-overview" href="/#lernpfade">Alle Lernpfade</Link>
            </div>
          </details>
          <details className="nav-tools">
            <summary>Tools <span aria-hidden="true">⌄</span></summary>
            <div className="nav-tools-menu">
              <Link href="/tools/ipv4-subnetting">IPv4-Subnetzrechner</Link>
              <Link href="/tools/ipv6-subnetting">IPv6-Subnetzrechner</Link>
              <Link href="/tools/pruefungsrechner">Prüfungsrechner</Link>
              <Link className="nav-tools-overview" href="/tools">Alle Tools</Link>
            </div>
          </details>
          <Link href="/labs">Labs</Link>
          <Link href="/#news">IT-News</Link>
          <Link className="nav-search" href="/suche"><span aria-hidden="true">⌕</span> Suche</Link>
          <Link className="nav-cta" href={user ? '/konto' : '/login'}>{user ? 'Mein Bereich' : 'Anmelden'}</Link>
        </nav>
      </div>
    </header>
  </>
}
