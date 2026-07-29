'use client'

import { FormEvent, useState } from 'react'
import { useRouter, useSearchParams } from 'next/navigation'

export function LoginForm() {
  const router = useRouter()
  const searchParams = useSearchParams()
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')
  const [pending, setPending] = useState(false)

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    setPending(true)
    setError('')
    const response = await fetch('/api/users/login', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ email, password }),
    })
    if (!response.ok) {
      setError('E-Mail-Adresse oder Passwort sind nicht korrekt.')
      setPending(false)
      return
    }
    const next = searchParams.get('next')
    router.push(next?.startsWith('/') ? next : '/konto')
    router.refresh()
  }

  return <form className="lab-login-form" onSubmit={submit}>
    <label>E-Mail-Adresse<input type="email" autoComplete="email" value={email} onChange={(event) => setEmail(event.target.value)} required /></label>
    <label>Passwort<input type="password" autoComplete="current-password" value={password} onChange={(event) => setPassword(event.target.value)} required /></label>
    {error && <p className="lab-form-error" role="alert">{error}</p>}
    <button type="submit" disabled={pending}>{pending ? 'Anmeldung läuft …' : 'Anmelden'}</button>
  </form>
}
