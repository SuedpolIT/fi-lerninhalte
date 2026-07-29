import config from '@payload-config'
import Link from 'next/link'
import { headers } from 'next/headers'
import { redirect } from 'next/navigation'
import { getPayload } from 'payload'
import { Brand } from '@/components/Brand'
import { hardwareLessons } from '@/data/hardwareStructure'
import { networkLessons } from '@/data/networkStructure'
import { getLabUser } from '@/lib/labs/auth'
import { LogoutButton } from '@/app/(frontend)/labs/LogoutButton'
import { AccountSettingsForm } from './AccountSettingsForm'

export const dynamic = 'force-dynamic'
export const metadata = { title: 'Mein Bereich | Lernraum' }

export default async function AccountPage() {
  const user = await getLabUser(await headers())
  if (!user) redirect('/login?next=/konto')
  const payload = await getPayload({ config })
  const result = await payload.find({ collection: 'lesson-progress', where: { user: { equals: user.id } }, limit: 1000, sort: '-lastVisitedAt', overrideAccess: true })
  const paths = [
    { slug: 'hardwaregrundlagen', title: 'Hardwaregrundlagen', lessons: hardwareLessons },
    { slug: 'netzwerkgrundlagen', title: 'Netzwerkgrundlagen', lessons: networkLessons },
  ] as const

  return <>
    <div className="utility-bar"><div className="container"><span>Persönlicher Lernbereich</span><LogoutButton /></div></div>
    <header className="site-header"><div className="container header-inner"><Brand /><nav className="nav" aria-label="Hauptnavigation"><Link href="/#lernpfade">Lernpfade</Link><Link href="/labs">Labs</Link><Link href="/#news">IT-News</Link><Link className="nav-search" href="/suche"><span aria-hidden="true">⌕</span> Suche</Link><Link className="nav-cta" href="/konto">Mein Bereich</Link></nav></div></header>
    <main>
      <section className="progress-hero"><div className="container"><span className="section-kicker">Persönlicher Bereich</span><h1>Mein Bereich</h1><p>Lernfortschritt verfolgen, zuletzt bearbeitete Inhalte wiederaufnehmen und Accountdaten verwalten.</p></div></section>
      <section className="account-dashboard container">
        <div className="account-main">
          <div className="section-heading"><span className="section-kicker">Lernfortschritt</span><h2>Meine Lernpfade</h2></div>
          <div className="progress-section">{paths.map((path) => {
            const records = result.docs.filter((record) => record.learningPath === path.slug)
            const completedSlugs = new Set(records.filter((record) => record.completed).map((record) => record.lessonSlug))
            const completed = path.lessons.filter((lesson) => completedSlugs.has(lesson.slug)).length
            const percent = path.lessons.length ? Math.round(completed / path.lessons.length * 100) : 0
            const latest = records[0]
            return <article className="progress-card" key={path.slug}><header><div><span>Grundlagenfach</span><h2>{path.title}</h2></div><strong>{percent}%</strong></header><div className="progress-large-track"><span style={{ width: `${percent}%` }} /></div><p>{completed} von {path.lessons.length} Lernseiten abgeschlossen</p><div className="progress-card-actions">{latest ? <Link className="button button-primary" href={`/lernpfade/${path.slug}/${latest.lessonSlug}`}>Weiterlernen: {latest.lessonTitle}</Link> : <Link className="button button-primary" href={`/lernpfade/${path.slug}`}>Lernpfad beginnen</Link>}<Link className="button button-secondary" href={`/lernpfade/${path.slug}`}>Alle Inhalte</Link></div></article>
          })}</div>
        </div>
        <aside className="account-settings"><span className="section-kicker">Account</span><h2>Account verwalten</h2><p>Änderungen werden erst nach Bestätigung mit dem aktuellen Passwort gespeichert.</p><AccountSettingsForm initialEmail={user.email ?? ''} /></aside>
      </section>
    </main>
  </>
}
