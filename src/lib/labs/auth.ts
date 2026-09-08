import config from '@payload-config'
import { getPayload } from 'payload'
import type { ReadonlyHeaders } from 'next/dist/server/web/spec-extension/adapters/headers'

export type LabUser = {
  id: number | string
  collection: 'users'
  email?: string | null
  role?: 'learner' | 'instructor' | 'admin' | null
  labsEnabled?: boolean | null
}

export async function getLabUser(requestHeaders: Headers | ReadonlyHeaders) {
  const payload = await getPayload({ config })
  const { user } = await payload.auth({ headers: requestHeaders as Headers })
  if (!user || user.collection !== 'users') return null
  return user as LabUser | null
}

export function mayUseLabs(user: LabUser | null) {
  if (!user) return false
  return user.role !== 'learner' || user.labsEnabled === true
}

export function isInstructor(user: LabUser | null) {
  return user?.role === 'instructor' || user?.role === 'admin'
}
