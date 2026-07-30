'use client'

import { useState } from 'react'

export function AdminLogoutButton() {
  const [pending, setPending] = useState(false)
  const buttonStyle = {
    alignItems: 'center', background: '#0088b5', border: '1px solid #39b9c4', borderRadius: 8,
    color: '#fff', cursor: pending ? 'wait' : 'pointer', display: 'flex', font: 'inherit',
    fontWeight: 700, gap: 9, justifyContent: 'center', margin: 12, opacity: pending ? .7 : 1,
    padding: '11px 15px', width: 'calc(100% - 24px)',
  } as const

  async function logout() {
    setPending(true)
    try {
      const options = {
        method: 'POST',
        credentials: 'include' as const,
        headers: { 'Content-Type': 'application/json' },
      }

      // Auf /admin/unauthorized kann statt eines CMS-Tokens ein Token des
      // Lernportals vorhanden sein. Die jeweils passende Route entfernt es.
      await fetch('/api/cms-users/logout?allSessions=false', options)
      await fetch('/api/users/logout?allSessions=false', options)
      window.location.assign('/admin/login')
    } catch {
      // Auch bei einem Netzwerkfehler zurück zur Anmeldung. Ein noch
      // vorhandenes Token wird dort erneut anhand seiner Collection geprüft.
      window.location.assign('/admin/login')
    }
  }

  return <button className="lernraum-admin-logout" style={buttonStyle} type="button" onClick={logout} disabled={pending}>
    <span aria-hidden="true">↪</span>
    {pending ? 'Wird abgemeldet …' : 'Ausloggen'}
  </button>
}
