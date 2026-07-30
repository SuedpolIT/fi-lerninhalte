import Link from 'next/link'
import { Suspense } from 'react'
import { Brand } from '@/components/Brand'
import { SiteHeader } from '@/components/SiteHeader'
import { LoginForm } from './LoginForm'

export const metadata = { title: 'Anmeldung | Lernraum' }

export default function LoginPage() {
  return <><SiteHeader /><main className="lab-auth-page">
    <section className="lab-auth-card">
      <Brand />
      <span className="section-kicker">Persönlicher Lernbereich</span>
      <h1>Im Lernraum anmelden</h1>
      <p>Nach der Anmeldung kannst du deinen Lernfortschritt verfolgen, Inhalte wiederaufnehmen und deine Accountdaten verwalten.</p>
      <Suspense fallback={<p>Anmeldung wird geladen …</p>}><LoginForm /></Suspense>
      <p className="lab-account-note">Benutzerkonten werden durch den Dozenten bereitgestellt. Eine öffentliche Registrierung ist nicht vorgesehen.</p>
      <Link className="lab-back-link" href="/">← Zurück zur Startseite</Link>
    </section>
  </main></>
}
