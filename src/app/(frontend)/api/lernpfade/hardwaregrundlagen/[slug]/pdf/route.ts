import { NextResponse } from 'next/server'
import { hardwareContent } from '@/data/hardwareContent'
import { hardwareLessons } from '@/data/hardwareStructure'
import { createHardwareLessonPdf, hardwareLessonPdfFilename } from '@/lib/hardwareLessonPdf'
import { getLabUser } from '@/lib/labs/auth'

export const runtime = 'nodejs'
export const dynamic = 'force-dynamic'

type Context = { params: Promise<{ slug: string }> }

export async function GET(request: Request, { params }: Context) {
  const user = await getLabUser(request.headers)
  if (!user) return NextResponse.json({ error: 'Für den PDF-Download ist eine Anmeldung erforderlich.' }, { status: 401, headers: { 'Cache-Control': 'private, no-store' } })

  const { slug } = await params
  const lesson = hardwareLessons.find((item) => item.slug === slug)
  if (!lesson) return NextResponse.json({ error: 'Lernseite nicht gefunden.' }, { status: 404 })

  const pdf = await createHardwareLessonPdf(lesson, hardwareContent[slug])
  const filename = hardwareLessonPdfFilename(lesson)
  return new NextResponse(new Uint8Array(pdf), { headers: {
    'Content-Type': 'application/pdf',
    'Content-Disposition': `attachment; filename="${filename}"; filename*=UTF-8''${encodeURIComponent(filename)}`,
    'Cache-Control': 'private, no-store',
    'X-Content-Type-Options': 'nosniff',
  } })
}
