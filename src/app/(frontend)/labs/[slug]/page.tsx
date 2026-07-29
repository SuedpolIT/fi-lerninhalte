import Link from 'next/link'
import { headers } from 'next/headers'
import { notFound, redirect } from 'next/navigation'
import { Brand } from '@/components/Brand'
import { labCatalog } from '@/lib/labs/catalog'
import { getLabUser } from '@/lib/labs/auth'
import { LabTerminal } from './LabTerminal'

type Props = { params: Promise<{ slug: string }> }
export const dynamic = 'force-dynamic'

export default async function LabPage({ params }: Props) {
  const { slug } = await params
  const lab = labCatalog.find((entry) => entry.slug === slug)
  if (!lab) notFound()
  const user = await getLabUser(await headers())
  if (!user) redirect(`/login?next=/labs/${slug}`)
  return <>
    <header className="site-header"><div className="container header-inner"><Brand /><nav className="nav"><Link href="/labs">← Alle Labs</Link></nav></div></header>
    <main className="lab-workspace container">
      <div className="breadcrumbs"><Link href="/">Startseite</Link><span>/</span><Link href="/labs">Labs</Link><span>/</span><span>{lab.title}</span></div>
      <span className="section-kicker">Lokaler Prototyp · keine Container-Ausführung</span><h1>{lab.title}</h1>
      <div className="lab-workspace-grid"><section className="lab-instructions"><h2>Aufgabe</h2><ol><li>Ermittle dein aktuelles Arbeitsverzeichnis.</li><li>Zeige alle Dateien einschließlich ihrer Rechte an.</li><li>Lies die Aufgabenstellung.</li><li>Ermittle Besitzer, Gruppe und Zugriffsrechte von <code>dokument.txt</code>.</li></ol><h2>Vorbereitete Befehle</h2><div className="lab-command-list">{lab.commands.map((command) => <code key={command}>{command}</code>)}</div><p className="lab-prototype-note">Die Eingaben werden aktuell nur gegen fest definierte Antworten geprüft und nicht auf dem Betriebssystem ausgeführt.</p></section><LabTerminal /></div>
    </main>
  </>
}
