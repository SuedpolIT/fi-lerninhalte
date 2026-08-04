import { NextResponse } from 'next/server'
import { networkContent } from '@/data/networkContent'
import { networkLessons } from '@/data/networkStructure'
import { createHardwareLessonPdf, hardwareLessonPdfFilename } from '@/lib/hardwareLessonPdf'
import { getLabUser } from '@/lib/labs/auth'

export const dynamic = 'force-dynamic'
type Props = { params: Promise<{ slug: string }> }

export async function GET(request: Request, { params }: Props) {
  const user = await getLabUser(request.headers)
  if (!user) return NextResponse.json({ error: 'Für den PDF-Download ist eine Anmeldung erforderlich.' }, { status: 401, headers: { 'Cache-Control': 'private, no-store' } })

  const { slug } = await params
  const item = networkLessons.find((entry) => entry.slug === slug)
  const content = networkContent[slug]
  if (!item || !content) return NextResponse.json({ error: 'Lerninhalt nicht gefunden oder noch nicht ausgearbeitet.' }, { status: 404 })
  const pdf = await createHardwareLessonPdf(item, content, 'Netzwerkgrundlagen')
  return new NextResponse(new Uint8Array(pdf), { headers: { 'Content-Type': 'application/pdf', 'Content-Disposition': `attachment; filename="${hardwareLessonPdfFilename(item)}"`, 'Cache-Control': 'private, no-store', 'X-Content-Type-Options': 'nosniff' } })
}
