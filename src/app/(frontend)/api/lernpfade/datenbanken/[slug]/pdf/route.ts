import { NextResponse } from 'next/server'
import { databaseContent } from '@/data/databaseContent'
import { databaseLessons } from '@/data/databaseStructure'
import { createHardwareLessonPdf, hardwareLessonPdfFilename } from '@/lib/hardwareLessonPdf'
import { getLabUser } from '@/lib/labs/auth'

export const dynamic = 'force-dynamic'
type Props = { params: Promise<{ slug: string }> }
export async function GET(request: Request, { params }: Props) {
  const user = await getLabUser(request.headers)
  if (!user) return NextResponse.json({ error: 'Für den PDF-Download ist eine Anmeldung erforderlich.' }, { status: 401 })
  const { slug } = await params
  const item = databaseLessons.find((entry) => entry.slug === slug), content = databaseContent[slug]
  if (!item || !content) return NextResponse.json({ error: 'Lerninhalt nicht gefunden.' }, { status: 404 })
  const pdf = await createHardwareLessonPdf(item, content, 'Datenbanken')
  return new NextResponse(new Uint8Array(pdf), { headers: { 'Content-Type': 'application/pdf', 'Content-Disposition': `attachment; filename="${hardwareLessonPdfFilename(item)}"`, 'Cache-Control': 'private, no-store' } })
}
