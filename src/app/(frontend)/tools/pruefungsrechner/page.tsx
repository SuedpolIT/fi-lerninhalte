import type { Metadata } from 'next'
import Link from 'next/link'
import { SiteHeader } from '@/components/SiteHeader'
import { ExamCalculator } from '@/components/ExamCalculator'

export const metadata: Metadata = {
  title: 'Prüfungsrechner | Lernraum Fachinformatik',
  description: 'Abschlussnote und Bestehen der gestreckten Abschlussprüfung für Fachinformatiker berechnen.',
}

export default function ExamCalculatorPage() {
  return <><SiteHeader /><main>
    <section className="tools-hero"><div className="container"><nav className="breadcrumbs"><Link href="/">Startseite</Link><span>/</span><Link href="/tools">Tools</Link><span>/</span><span>Prüfungsrechner</span></nav><span className="section-kicker">Abschlussprüfung</span><h1>Prüfungsrechner</h1><p>Berechne das voraussichtliche Gesamtergebnis und prüfe die Bestehensregeln der Abschlussprüfung für Fachinformatiker.</p></div></section>
    <div className="container tools-grid"><ExamCalculator /><section className="exam-sources"><h2>Berechnungsgrundlage</h2><p>Die Berechnung verwendet die Gewichtungen und Bestehensregeln der Ausbildungsordnung für Fachinformatiker aus dem Jahr 2020.</p><ul><li><a href="https://www.ihk.de/blueprint/servlet/resource/blob/4846794/908389a3b9f96bb396bef87363426618/verordnung-fachinformatiker-in-2020-data.pdf" target="_blank" rel="noreferrer">Verordnung über die Berufsausbildung zum Fachinformatiker und zur Fachinformatikerin</a></li><li><a href="https://www.ihk.de/blueprint/servlet/resource/blob/5730764/5d4c9ff42fb9c46aeb27686cae64b99a/hinweise-zur-abschlusspruefung-it-berufe-01-08-2020-aktuell-data.pdf" target="_blank" rel="noreferrer">IHK-Hinweise zur Abschlussprüfung der IT-Berufe</a></li></ul></section></div>
  </main></>
}
