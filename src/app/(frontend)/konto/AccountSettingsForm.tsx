'use client'

import { FormEvent, useState } from 'react'

export function AccountSettingsForm({ initialEmail }: { initialEmail: string }) {
  const [email, setEmail] = useState(initialEmail)
  const [currentPassword, setCurrentPassword] = useState('')
  const [newPassword, setNewPassword] = useState('')
  const [message, setMessage] = useState('')
  const [error, setError] = useState('')
  const [pending, setPending] = useState(false)

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    setPending(true)
    setMessage('')
    setError('')
    const response = await fetch('/api/account', {
      method: 'PATCH',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ email, currentPassword, newPassword: newPassword || undefined }),
    })
    const data = await response.json()
    if (!response.ok) setError(data.error ?? 'Die Änderungen konnten nicht gespeichert werden.')
    else {
      setEmail(data.email)
      setCurrentPassword('')
      setNewPassword('')
      setMessage(data.passwordChanged ? 'E-Mail-Adresse und Passwort wurden aktualisiert.' : 'Die E-Mail-Adresse wurde aktualisiert.')
    }
    setPending(false)
  }

  return <form className="account-settings-form" onSubmit={submit}>
    <label>E-Mail-Adresse<input type="email" autoComplete="email" value={email} onChange={(event) => setEmail(event.target.value)} required /></label>
    <label>Aktuelles Passwort<input type="password" autoComplete="current-password" value={currentPassword} onChange={(event) => setCurrentPassword(event.target.value)} required /></label>
    <label>Neues Passwort <small>Optional, mindestens 8 Zeichen</small><input type="password" autoComplete="new-password" minLength={8} value={newPassword} onChange={(event) => setNewPassword(event.target.value)} /></label>
    {error && <p className="account-form-error" role="alert">{error}</p>}
    {message && <p className="account-form-success" role="status">{message}</p>}
    <button type="submit" disabled={pending}>{pending ? 'Speichern …' : 'Accountdaten speichern'}</button>
  </form>
}
