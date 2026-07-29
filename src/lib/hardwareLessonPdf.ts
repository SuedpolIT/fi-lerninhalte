import fs from 'node:fs'
import path from 'node:path'
import PDFDocument from 'pdfkit/js/pdfkit.standalone.js'
import sharp from 'sharp'
import type { HardwareChapter, HardwareLesson } from '@/data/hardwareStructure'
import type { ContentSection, ReviewedLessonContent } from '@/data/hardwareContent'

const COLORS = { ink: '#24313a', muted: '#65737c', blue: '#078bb5', cyan: '#44bbc5', green: '#65983c', line: '#d8e1e5', soft: '#f1f6f7', white: '#ffffff' }
const fontPath = (bold = false) => path.join(process.cwd(), 'node_modules', 'dejavu-fonts-ttf', 'ttf', bold ? 'DejaVuSans-Bold.ttf' : 'DejaVuSans.ttf')
const monoFontPath = () => path.join(process.cwd(), 'node_modules', 'dejavu-fonts-ttf', 'ttf', 'DejaVuSansMono.ttf')

export function hardwareLessonPdfFilename(lesson: HardwareLesson) {
  return `${lesson.title.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/ß/g, 'ss').replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '')}.pdf`
}

export async function createHardwareLessonPdf(lesson: HardwareLesson & { chapter: HardwareChapter }, content?: ReviewedLessonContent, subject = 'Hardwaregrundlagen') {
  const doc = new PDFDocument({ size: 'A4', margins: { top: 58, right: 52, bottom: 62, left: 52 }, bufferPages: true, info: { Title: lesson.title, Subject: `${subject} - Lernunterlage`, Author: 'Lernraum' } })
  const chunks: Buffer[] = []
  doc.on('data', (chunk) => chunks.push(Buffer.from(chunk)))
  doc.registerFont('Noto', fs.readFileSync(fontPath()))
    .registerFont('Noto-Semibold', fs.readFileSync(fontPath(true)))
    .registerFont('Noto-Bold', fs.readFileSync(fontPath(true)))
    .registerFont('Mono', fs.readFileSync(monoFontPath()))
  doc.font('Noto').fillColor(COLORS.ink)
  drawBrandHeader(doc)
  doc.font('Noto-Semibold').fontSize(9).fillColor(COLORS.green).text(`${subject.toLocaleUpperCase('de-DE')} · KAPITEL ${String(lesson.chapter.order).padStart(2, '0')}`)
  if (lesson.group) doc.moveDown(0.35).fillColor(COLORS.muted).text(lesson.group)
  doc.moveDown(0.45).font('Noto-Bold').fontSize(24).fillColor(COLORS.ink).text(lesson.title, { lineGap: 2 }).moveDown(0.6)

  if (content) {
    drawStatus(doc, content.reviewedOn)
    doc.moveDown(0.7).font('Noto').fontSize(11).fillColor(COLORS.ink).text(content.intro, { lineGap: 3 }).moveDown(0.8)
    for (const section of content.sections) await drawSection(doc, section)
    ensureSpace(doc, Math.min(80 + content.notes.length * 34, 320))
    drawHeading(doc, 'Fachliche Einordnung und Aktualisierungen')
    drawBullets(doc, content.notes)
    ensureSpace(doc, 180)
    drawHeading(doc, 'Quellen zur fachlichen Prüfung')
    for (const source of content.sources) {
      ensureSpace(doc, 44)
      doc.font('Noto-Semibold').fontSize(9.5).fillColor(COLORS.blue).text(source.label, { lineGap: 1 })
      doc.font('Noto').fontSize(8).fillColor(COLORS.muted).text(source.url, { link: source.url, underline: true, lineGap: 1 }).moveDown(0.5)
    }
  } else {
    drawStatus(doc, 'Inhaltliche Prüfung ausstehend', false)
    doc.moveDown(0.8).font('Noto').fontSize(11).fillColor(COLORS.ink).text('Die Seitenstruktur wurde aus dem vorhandenen Unterrichtsmaterial übernommen. Der Inhalt wird nach fachlicher Prüfung und Aktualisierung an dieser Stelle als Webseite bereitgestellt.', { lineGap: 3 }).moveDown(1)
    drawTable(doc, ['Angabe', 'Wert'], [['Quelle', lesson.sourcePath], ['Ausgangsformat', lesson.sourceType]])
  }
  addFooters(doc, lesson.title)
  doc.end()
  await new Promise<void>((resolve, reject) => { doc.on('end', resolve); doc.on('error', reject) })
  return Buffer.concat(chunks)
}

function drawBrandHeader(doc: PDFKit.PDFDocument) {
  const logo = path.join(process.cwd(), 'public', 'images', 'brand', 'ibb-logo.png')
  if (fs.existsSync(logo)) doc.image(`data:image/png;base64,${fs.readFileSync(logo).toString('base64')}`, 52, 30, { fit: [82, 28] })
  doc.save().moveTo(145, 43).lineTo(doc.page.width - 52, 43).lineWidth(2).stroke(COLORS.cyan).restore()
  doc.y = 72
}

function drawStatus(doc: PDFKit.PDFDocument, value: string, reviewed = true) {
  ensureSpace(doc, 38)
  const y = doc.y
  doc.roundedRect(52, y, doc.page.width - 104, 30, 5).fill(reviewed ? '#e9f6ef' : COLORS.soft)
  doc.fillColor(reviewed ? COLORS.green : COLORS.muted).font('Noto-Semibold').fontSize(9).text(reviewed ? 'Fachlich geprüft' : 'Status', 64, y + 9, { continued: true })
  doc.font('Noto').text(`   ${reviewed ? `Stand: ${value}` : value}`)
  doc.y = y + 34
}

async function drawSection(doc: PDFKit.PDFDocument, section: ContentSection) {
  if (section.table && !section.paragraphs?.length && !section.image && !section.gallery?.length && !section.bullets?.length && !section.formulas?.length && !section.timeline?.length) ensureSpace(doc, 150)
  if (section.image) ensureSpace(doc, 390)
  if (section.codeBlocks?.length) ensureSpace(doc, 360)
  drawHeading(doc, section.heading)
  for (const paragraph of section.paragraphs ?? []) doc.font('Noto').fontSize(10).fillColor(COLORS.ink).text(paragraph, { lineGap: 2.5 }).moveDown(0.65)
  if (section.image) await drawImage(doc, section.image)
  for (const image of section.gallery ?? []) await drawImage(doc, image)
  if (section.bullets) drawBullets(doc, section.bullets)
  for (const block of section.codeBlocks ?? []) drawCodeBlock(doc, block)
  for (const formula of section.formulas ?? []) drawFormula(doc, formula)
  for (const entry of section.timeline ?? []) {
    ensureSpace(doc, 48)
    const y = doc.y
    doc.circle(60, y + 7, 4).fill(COLORS.green)
    doc.font('Noto-Semibold').fontSize(9.5).fillColor(COLORS.ink).text(entry.label, 74, y, { width: 420 })
    doc.font('Noto').fontSize(9).text(entry.text, 74, doc.y + 3, { width: 420, lineGap: 2 }).moveDown(0.55)
  }
  if (section.table) drawTable(doc, section.table.headers, section.table.rows)
  doc.moveDown(0.6)
}

function drawCodeBlock(doc: PDFKit.PDFDocument, block: NonNullable<ContentSection['codeBlocks']>[number]) {
  doc.font('Mono').fontSize(8.5)
  const codeHeight = doc.heightOfString(block.code, { width: 435, lineGap: 2 })
  const boxHeight = 48 + codeHeight
  ensureSpace(doc, Math.min(boxHeight, 240))
  const y = doc.y
  doc.roundedRect(52, y, doc.page.width - 104, boxHeight, 5).fill('#183846')
  doc.font('Noto-Semibold').fontSize(9.5).fillColor('#a9e1e5').text(block.label, 66, y + 12, { width: 435 })
  doc.font('Mono').fontSize(8.5).fillColor(COLORS.white).text(block.code, 66, doc.y + 8, { width: 435, lineGap: 2 })
  doc.y = y + boxHeight + 10
  doc.x = 52
}

function drawFormula(doc: PDFKit.PDFDocument, formula: NonNullable<ContentSection['formulas']>[number]) {
  doc.font('Noto').fontSize(9)
  const boxHeight = 58 + formula.example.reduce((sum, line) => sum + doc.heightOfString(line, { width: 435 }), 0)
  ensureSpace(doc, Math.min(boxHeight, 180))
  const y = doc.y
  doc.roundedRect(52, y, doc.page.width - 104, boxHeight, 5).fill(COLORS.soft)
  doc.fillColor(COLORS.ink).font('Noto-Semibold').fontSize(10).text(formula.label, 66, y + 12, { width: 435 })
  doc.fillColor(COLORS.blue).fontSize(9.5).text(formula.formula, 66, doc.y + 5, { width: 435 })
  doc.fillColor(COLORS.ink).font('Noto').fontSize(9)
  for (const line of formula.example) doc.text(line, 66, doc.y + 3, { width: 435 })
  doc.y = y + boxHeight + 10
  doc.x = 52
}

function drawHeading(doc: PDFKit.PDFDocument, heading: string) {
  ensureSpace(doc, 60)
  doc.x = 52
  doc.moveDown(0.4).font('Noto-Bold').fontSize(15).fillColor(COLORS.ink).text(heading, { lineGap: 2 }).moveDown(0.35)
  doc.save().moveTo(52, doc.y).lineTo(104, doc.y).lineWidth(2).stroke(COLORS.cyan).restore()
  doc.moveDown(0.7)
}

function drawBullets(doc: PDFKit.PDFDocument, bullets: string[]) {
  for (const bullet of bullets) {
    ensureSpace(doc, 34)
    const y = doc.y
    doc.font('Noto').fontSize(10).fillColor(COLORS.green).text('•', 56, y)
    doc.fillColor(COLORS.ink).text(bullet, 72, y, { width: 420, lineGap: 2 }).moveDown(0.45)
  }
}

async function drawImage(doc: PDFKit.PDFDocument, image: { src: string; alt: string; caption: string }) {
  const assetPath = path.join(process.cwd(), 'public', image.src.replace(/^\//, ''))
  if (!fs.existsSync(assetPath)) return
  try {
    const png = await sharp(fs.readFileSync(assetPath)).resize({ width: 1200, withoutEnlargement: true }).png().toBuffer()
    const metadata = await sharp(png).metadata()
    if (image.src.endsWith('/raid-levels-vergleich.svg')) {
      const segments = [
        { top: 110, height: 885 },
        { top: 1000, height: 900 },
        { top: 1905, height: 900 },
        { top: 2810, height: 900 },
        { top: 3715, height: 890 },
      ]
      for (const segment of segments) {
        const panel = await sharp(png).extract({ left: 0, top: segment.top, width: metadata.width ?? 1200, height: segment.height }).png().toBuffer()
        const maxWidth = doc.page.width - 104
        const height = Math.min(maxWidth * (segment.height / (metadata.width ?? 1200)), 350)
        ensureSpace(doc, height + 18)
        const y = doc.y
        doc.image(`data:image/png;base64,${panel.toString('base64')}`, 52, y, { fit: [maxWidth, height], align: 'center', valign: 'center' })
        doc.y = y + height + 12
        doc.x = 52
      }
      doc.font('Noto').fontSize(8).fillColor(COLORS.muted).text(image.caption, 52, doc.y, { width: doc.page.width - 104, align: 'center', lineGap: 1 }).moveDown(0.8)
      return
    }
    const maxWidth = doc.page.width - 104
    const height = Math.min(maxWidth * ((metadata.height ?? 800) / (metadata.width ?? 1200)), 330)
    ensureSpace(doc, Math.min(height + 60, 390))
    const y = doc.y
    doc.image(`data:image/png;base64,${png.toString('base64')}`, 52, y, { fit: [maxWidth, height], align: 'center', valign: 'center' })
    doc.y = y + height + 8
    doc.x = 52
    doc.font('Noto').fontSize(8).fillColor(COLORS.muted).text(image.caption, 52, doc.y, { width: maxWidth, align: 'center', lineGap: 1 }).moveDown(0.8)
  } catch {
    doc.font('Noto').fontSize(8).fillColor(COLORS.muted).text(image.caption, { align: 'center' })
  }
}

function drawTable(doc: PDFKit.PDFDocument, headers: string[], rows: string[][]) {
  const x = 52
  const totalWidth = doc.page.width - 104
  const widths = headers.map(() => totalWidth / headers.length)
  const padding = 6
  const rowHeight = (cells: string[], bold = false) => Math.max(27, ...cells.map((cell, index) => {
    doc.font(bold ? 'Noto-Semibold' : 'Noto').fontSize(bold ? 8.5 : 8.2)
    return doc.heightOfString(cell, { width: widths[index] - padding * 2, lineGap: 1 }) + padding * 2
  }))
  const drawRow = (cells: string[], header = false) => {
    const height = rowHeight(cells, header)
    if (doc.y + height > doc.page.height - 62) { doc.addPage(); drawBrandHeader(doc); if (!header) drawRow(headers, true) }
    const y = doc.y
    let cellX = x
    cells.forEach((cell, index) => {
      doc.rect(cellX, y, widths[index], height).fillAndStroke(header ? COLORS.blue : (index % 2 ? '#f7fafb' : COLORS.white), COLORS.line)
      doc.font(header ? 'Noto-Semibold' : 'Noto').fontSize(header ? 8.5 : 8.2).fillColor(header ? COLORS.white : COLORS.ink).text(cell, cellX + padding, y + padding, { width: widths[index] - padding * 2, lineGap: 1 })
      cellX += widths[index]
    })
    doc.y = y + height
    doc.x = x
  }
  ensureSpace(doc, rowHeight(headers, true) + (rows[0] ? rowHeight(rows[0]) : 30))
  drawRow(headers, true)
  rows.forEach((row) => drawRow(row))
  doc.moveDown(0.8)
}

function ensureSpace(doc: PDFKit.PDFDocument, height: number) {
  if (doc.y + height > doc.page.height - 62) {
    doc.addPage()
    drawBrandHeader(doc)
  }
  doc.x = 52
}

function addFooters(doc: PDFKit.PDFDocument, title: string) {
  const range = doc.bufferedPageRange()
  for (let index = 0; index < range.count; index++) {
    doc.switchToPage(range.start + index)
    const originalBottomMargin = doc.page.margins.bottom
    doc.page.margins.bottom = 0
    const y = doc.page.height - 38
    doc.save().moveTo(52, y - 8).lineTo(doc.page.width - 52, y - 8).lineWidth(0.5).stroke(COLORS.line).restore()
    doc.font('Noto').fontSize(7.5).fillColor(COLORS.muted).text(title, 52, y, { width: 390, lineBreak: false }).text(`Seite ${index + 1} von ${range.count}`, doc.page.width - 150, y, { width: 98, align: 'right', lineBreak: false })
    doc.page.margins.bottom = originalBottomMargin
  }
}
