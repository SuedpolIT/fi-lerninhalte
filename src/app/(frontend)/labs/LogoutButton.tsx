'use client'

import { useRouter } from 'next/navigation'

export function LogoutButton() {
  const router = useRouter()
  async function logout() {
    await fetch('/api/users/logout?allSessions=false', {
      method: 'POST',
      credentials: 'include',
      headers: { 'Content-Type': 'application/json' },
    })
    router.push('/login')
    router.refresh()
  }
  return <button className="account-logout" type="button" onClick={logout}>Vom Lernportal abmelden</button>
}
