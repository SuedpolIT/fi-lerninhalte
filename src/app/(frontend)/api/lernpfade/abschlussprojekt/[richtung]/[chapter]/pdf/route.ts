import { NextResponse } from 'next/server'
import { projectSystemIntegrationContent } from '@/data/projectSystemIntegrationContent'
import { createHardwareLessonPdf, hardwareLessonPdfFilename } from '@/lib/hardwareLessonPdf'
import { getLabUser } from '@/lib/labs/auth'

export const dynamic = 'force-dynamic'
type Props = { params: Promise<{ richtung: string; chapter: string }> }

export async function GET(request: Request, { params }: Props) {
  const user = await getLabUser(request.headers)
  if (!user) return NextResponse.json({ error: 'Für den PDF-Download ist eine Anmeldung erforderlich.' }, { status: 401, headers: { 'Cache-Control': 'private, no-store' } })
  const { richtung, chapter } = await params
  const content = richtung === 'systemintegration' ? projectSystemIntegrationContent[chapter] : undefined
  const chapterMeta = { praktikum: { title: 'Das Praktikum', order: 1 }, projektantrag: { title: 'Der Projektantrag', order: 2 }, projektdurchfuehrung: { title: 'Die Durchführung des Projekts', order: 3 }, abschlussdokumentation: { title: 'Die Abschlussdokumentation', order: 4 } } as const
  const meta = chapterMeta[chapter as keyof typeof chapterMeta]
  if (!content || !meta) return NextResponse.json({ error: 'Lerninhalt nicht gefunden.' }, { status: 404 })
  const { title, order } = meta
  const lesson = { title, slug: chapter, sourcePath: '', sourceType: 'PDF', group: 'Abschlussprojekt · Systemintegration' }
  const pdfLesson = { ...lesson, chapter: { order, title, slug: chapter, lessons: [lesson] } }
  const pdf = await createHardwareLessonPdf(pdfLesson, content, 'Abschlussprojekt Systemintegration')
  return new NextResponse(new Uint8Array(pdf), { headers: { 'Content-Type': 'application/pdf', 'Content-Disposition': `attachment; filename="${hardwareLessonPdfFilename(lesson)}"`, 'Cache-Control': 'private, no-store', 'X-Content-Type-Options': 'nosniff' } })
}
