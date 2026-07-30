import config from '@payload-config'
import { getPayload } from 'payload'

export async function PATCH(request: Request) {
  const payload = await getPayload({ config })
  const { user } = await payload.auth({ headers: request.headers })
  if (!user || user.collection !== 'users') return Response.json({ error: 'Nicht angemeldet.' }, { status: 401 })

  const body = await request.json().catch(() => null) as {
    email?: string
    currentPassword?: string
    newPassword?: string
  } | null
  const email = body?.email?.trim().toLowerCase()
  if (!email || !body?.currentPassword) {
    return Response.json({ error: 'E-Mail-Adresse und aktuelles Passwort sind erforderlich.' }, { status: 400 })
  }
  if (body.newPassword && body.newPassword.length < 8) {
    return Response.json({ error: 'Das neue Passwort muss mindestens 8 Zeichen lang sein.' }, { status: 400 })
  }

  try {
    await payload.login({
      collection: 'users',
      data: { email: user.email, password: body.currentPassword },
    })
  } catch {
    return Response.json({ error: 'Das aktuelle Passwort ist nicht korrekt.' }, { status: 403 })
  }

  try {
    const updated = await payload.update({
      collection: 'users',
      id: user.id,
      data: { email, ...(body.newPassword ? { password: body.newPassword } : {}) },
      overrideAccess: true,
    })
    return Response.json({ email: updated.email, passwordChanged: Boolean(body.newPassword) })
  } catch {
    return Response.json({ error: 'Die Accountdaten konnten nicht gespeichert werden. Möglicherweise wird die E-Mail-Adresse bereits verwendet.' }, { status: 400 })
  }
}
