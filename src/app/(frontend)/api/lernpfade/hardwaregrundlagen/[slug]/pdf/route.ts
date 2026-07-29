import { NextResponse } from 'next/server'
import { hardwareContent } from '@/data/hardwareContent'
import { hardwareLessons } from '@/data/hardwareStructure'
import { createHardwareLessonPdf, hardwareLessonPdfFilename } from '@/lib/hardwareLessonPdf'

export const runtime = 'nodejs'
export const dynamic = 'force-dynamic'

type Context = { params: Promise<{ slug: string }> }

export async function GET(_request: Request, { params }: Context) {
  const { slug } = await params
  const lesson = hardwareLessons.find((item) => item.slug === slug)
  if (!lesson) return NextResponse.json({ error: 'Lernseite nicht gefunden.' }, { status: 404 })

  // Zentraler Zugriffspunkt: Hier kann später eine Session- oder Rollenprüfung ergänzt werden.
  const pdf = await createHardwareLessonPdf(lesson, hardwareContent[slug])
  const filename = hardwareLessonPdfFilename(lesson)
  return new NextResponse(new Uint8Array(pdf), { headers: {
    'Content-Type': 'application/pdf',
    'Content-Disposition': `attachment; filename="${filename}"; filename*=UTF-8''${encodeURIComponent(filename)}`,
    'Cache-Control': 'private, no-store',
    'X-Content-Type-Options': 'nosniff',
  } })
}
