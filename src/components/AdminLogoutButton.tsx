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
      const response = await fetch('/api/users/logout?allSessions=false', {
        method: 'POST',
        credentials: 'include',
        headers: { 'Content-Type': 'application/json' },
      })
      if (!response.ok) throw new Error('Logout fehlgeschlagen')
      window.location.assign('/admin/login')
    } catch {
      setPending(false)
    }
  }

  return <button className="lernraum-admin-logout" style={buttonStyle} type="button" onClick={logout} disabled={pending}>
    <span aria-hidden="true">↪</span>
    {pending ? 'Wird abgemeldet …' : 'Ausloggen'}
  </button>
}
