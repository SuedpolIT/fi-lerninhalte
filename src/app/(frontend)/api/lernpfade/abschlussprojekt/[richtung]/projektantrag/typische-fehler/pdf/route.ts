import { NextResponse } from 'next/server'
import { projectApplicationErrorsContent } from '@/data/projectApplicationErrorsContent'
import { createHardwareLessonPdf, hardwareLessonPdfFilename } from '@/lib/hardwareLessonPdf'
import { getLabUser } from '@/lib/labs/auth'

export const dynamic = 'force-dynamic'
type Props = { params: Promise<{ richtung: string }> }

export async function GET(request: Request, { params }: Props) {
  const user = await getLabUser(request.headers)
  if (!user) return NextResponse.json({ error: 'Für den PDF-Download ist eine Anmeldung erforderlich.' }, { status: 401, headers: { 'Cache-Control': 'private, no-store' } })

  const { richtung } = await params
  if (richtung !== 'systemintegration') return NextResponse.json({ error: 'Lerninhalt nicht gefunden.' }, { status: 404 })

  const lesson = {
    title: 'Typische Fehler und wie man sie vermeidet',
    slug: 'projektantrag-typische-fehler',
    sourcePath: '',
    sourceType: 'PDF',
    group: 'Abschlussprojekt · Projektantrag',
  }
  const pdfLesson = {
    ...lesson,
    chapter: { order: 2, title: 'Der Projektantrag', slug: 'projektantrag', lessons: [lesson] },
  }
  const pdf = await createHardwareLessonPdf(pdfLesson, projectApplicationErrorsContent, 'Abschlussprojekt · Projektantrag')

  return new NextResponse(new Uint8Array(pdf), {
    headers: {
      'Content-Type': 'application/pdf',
      'Content-Disposition': `attachment; filename="${hardwareLessonPdfFilename(lesson)}"`,
      'Cache-Control': 'private, no-store',
      'X-Content-Type-Options': 'nosniff',
    },
  })
}
