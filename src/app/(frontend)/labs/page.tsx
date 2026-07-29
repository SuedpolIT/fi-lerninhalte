import Link from 'next/link'
import { headers } from 'next/headers'
import { Brand } from '@/components/Brand'
import { labCatalog } from '@/lib/labs/catalog'
import { getLabUser } from '@/lib/labs/auth'
import { LogoutButton } from './LogoutButton'

export const dynamic = 'force-dynamic'
export const metadata = { title: 'Interaktive Labs | Lernraum' }

const plannedAreas = [
  { title: 'Linux-Server', description: 'Praktische Übungen in Linux-basierten Serverumgebungen.', prototype: true },
  { title: 'Windows-Server', description: 'Aufgaben in Windows-basierten Serverumgebungen.' },
  { title: 'Installation', description: 'Installationsabläufe praktisch nachvollziehen und üben.' },
  { title: 'Datenbanken', description: 'Arbeit mit Datenbanken anhand praktischer Aufgaben vertiefen.' },
  { title: 'C#', description: 'Programmieraufgaben mit C# praktisch bearbeiten.' },
  { title: 'Python', description: 'Programmieraufgaben mit Python praktisch bearbeiten.' },
] as const

export default async function LabsPage() {
  const user = await getLabUser(await headers())
  const prototypeLab = labCatalog[0]

  return <>
    <div className="utility-bar"><div className="container"><span>Praktischer Lernbereich</span>{user ? <LogoutButton /> : <Link href="/login?next=/labs">Anmelden</Link>}</div></div>
    <header className="site-header"><div className="container header-inner"><Brand /><nav className="nav" aria-label="Hauptnavigation"><Link href="/#lernpfade">Lernpfade</Link><Link href="/labs">Labs</Link><Link href="/#news">IT-News</Link><Link className="nav-search" href="/suche"><span aria-hidden="true">⌕</span> Suche</Link><Link className="nav-cta" href={user ? '/konto' : '/login'}>{user ? 'Mein Bereich' : 'Anmelden'}</Link></nav></div></header>
    <main>
      <section className="lab-hero"><div className="container lab-hero-grid"><div><span className="section-kicker">Theorie praktisch anwenden</span><h1>Labs</h1><p>Die Labs sollen Lerninhalte durch praktische Übungen ergänzen. Angehende Fachinformatiker können dadurch theoretisches Wissen aufarbeiten, praktisch erproben und beide Bereiche miteinander verknüpfen.</p><div className="lab-hero-actions">{user ? <Link className="button button-primary" href="#verfuegbare-labs">Zu den Labs</Link> : <Link className="button button-primary" href="/login?next=/labs">Für die Labs anmelden</Link>}<Link className="button button-secondary" href="#geplante-bereiche">Geplante Bereiche</Link></div></div><div className="lab-purpose-card"><span>Das Ziel</span><strong>Verstehen durch Anwenden</strong><p>Die Lernseiten vermitteln die theoretischen Zusammenhänge. Die Labs sollen passende praktische Aufgaben bereitstellen, mit denen das Wissen nachvollzogen und gefestigt werden kann.</p></div></div></section>

      <section className="lab-intro-section container" id="geplante-bereiche">
        <div className="section-heading"><span className="section-kicker">Geplanter Ausbau</span><h2>Künftige Lab-Bereiche</h2><p>Diese Themenbereiche sollen schrittweise für praktische Übungen zur Verfügung stehen.</p></div>
        <div className="lab-area-grid">{plannedAreas.map((area, index) => <article className={'prototype' in area ? 'has-prototype' : undefined} key={area.title}><span>{String(index + 1).padStart(2, '0')}</span><h3>{area.title}</h3><p>{area.description}</p>{'prototype' in area ? <><small>Prototyp verfügbar</small><Link className="lab-area-action" href={user ? `/labs/${prototypeLab.slug}` : `/login?next=/labs/${prototypeLab.slug}`}>{user ? 'Linux-Lab öffnen →' : 'Anmelden und Lab öffnen →'}</Link></> : <small>In Planung</small>}</article>)}</div>
      </section>

      {!user ? <section className="lab-login-section"><div className="container"><div><span className="section-kicker">Geschützter Bereich</span><h2>Labs erfordern eine Anmeldung</h2><p>Die praktischen Übungsumgebungen stehen nur angemeldeten Benutzerkonten zur Verfügung. Eine öffentliche Registrierung ist nicht vorgesehen.</p></div><Link className="button button-primary" href={`/login?next=/labs/${prototypeLab.slug}`}>Anmelden und Linux-Lab öffnen</Link></div></section> : <section className="lab-section container" id="verfuegbare-labs">
        <div className="lab-user-state"><div><strong>Angemeldet als</strong><span>{user.email}</span></div><div><strong>Rolle</strong><span>{user.role ?? 'Bestandskonto'}</span></div><div><strong>Beispiel-Lab</strong><span>Linux-Prototyp verfügbar</span></div></div>
        <div className="lab-access-note"><h2>Linux-Prototyp ausprobieren</h2><p>Der aktuelle Prototyp zeigt beispielhaft, wie praktische Linux-Server-Übungen später in den Lernraum eingebunden werden können.</p><Link className="button button-primary" href={`/labs/${prototypeLab.slug}`}>Linux-Lab öffnen →</Link></div>
      </section>}
    </main>
  </>
}
