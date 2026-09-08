import fs from 'node:fs/promises'
import path from 'node:path'
import { NextResponse } from 'next/server'
import { getLabUser } from '@/lib/labs/auth'

const files = {
  'checkliste-projektantrag': { name: 'checkliste-projektantrag.pdf', type: 'application/pdf' },
  'bewertungsmatrix-projektdokumentation': { name: 'bewertungsmatrix-projektdokumentation.pdf', type: 'application/pdf' },
  'muster-projektantrag-fisi-saarland': { name: 'muster-projektantrag-fisi-saarland.docx', type: 'application/vnd.openxmlformats-officedocument.wordprocessingml.document' },
  'lastenheft-vorlage-erweitert': { name: 'lastenheft-vorlage-erweitert.docx', type: 'application/vnd.openxmlformats-officedocument.wordprocessingml.document' },
  'pflichtenheft-vorlage-erweitert': { name: 'pflichtenheft-vorlage-erweitert.docx', type: 'application/vnd.openxmlformats-officedocument.wordprocessingml.document' },
  'bewertung-projektdokumentation-infoblatt': { name: 'bewertung-projektdokumentation-infoblatt.pdf', type: 'application/pdf' },
  'bewertungsmatrix-projektarbeit': { name: 'bewertungsmatrix-projektarbeit.jpg', type: 'image/jpeg' },
  'checkliste-projektdokumentation': { name: 'checkliste-projektdokumentation.docx', type: 'application/vnd.openxmlformats-officedocument.wordprocessingml.document' },
  'grundgeruest-projektdokumentation': { name: 'grundgeruest-projektdokumentation.docx', type: 'application/vnd.openxmlformats-officedocument.wordprocessingml.document' },
  'muster-abschlussprojekt-fisi': { name: 'muster-abschlussprojekt-fisi.zip', type: 'application/zip' },
  'muster-abschlussprojekt-fiae': { name: 'muster-abschlussprojekt-fiae.zip', type: 'application/zip' },
  'bewertungsmatrix-praesentation': { name: 'bewertungsmatrix-praesentation.jpg', type: 'image/jpeg' },
  'checkliste-projektpraesentation': { name: 'checkliste-projektpraesentation.docx', type: 'application/vnd.openxmlformats-officedocument.wordprocessingml.document' },
  'muster-projektpraesentation-edge': { name: 'muster-projektpraesentation-edge.ppt', type: 'application/vnd.ms-powerpoint' },
  'bewertungsmatrix-fachgespraech': { name: 'bewertungsmatrix-fachgespraech.jpg', type: 'image/jpeg' },
} as const

type Props = { params: Promise<{ file: string }> }

export async function GET(request: Request, { params }: Props) {
  const user = await getLabUser(request.headers)
  if (!user) return NextResponse.json({ error: 'Für den Download ist eine Anmeldung erforderlich.' }, { status: 401, headers: { 'Cache-Control': 'private, no-store' } })
  const { file } = await params
  const entry = files[file as keyof typeof files]
  if (!entry) return NextResponse.json({ error: 'Datei nicht gefunden.' }, { status: 404 })
  const data = await fs.readFile(path.join(process.cwd(), 'private', 'downloads', 'abschlussprojekt', entry.name))
  return new NextResponse(new Uint8Array(data), { headers: { 'Content-Type': entry.type, 'Content-Disposition': `attachment; filename="${entry.name}"`, 'Content-Length': String(data.length), 'Cache-Control': 'private, no-store', 'X-Content-Type-Options': 'nosniff' } })
}
