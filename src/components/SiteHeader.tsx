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
          <Link href="/#lernpfade">Lernpfade</Link>
          <Link href="/labs">Labs</Link>
          <Link href="/#news">IT-News</Link>
          <Link className="nav-search" href="/suche"><span aria-hidden="true">⌕</span> Suche</Link>
          <Link className="nav-cta" href={user ? '/konto' : '/login'}>{user ? 'Mein Bereich' : 'Anmelden'}</Link>
        </nav>
      </div>
    </header>
  </>
}
