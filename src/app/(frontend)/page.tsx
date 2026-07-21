import config from '@payload-config'
import { getPayload } from 'payload'

type Module = { id?: string | null; title: string; label: string; description: string; href?: string | null }
type LearningPath = { id: number | string; title: string; category: 'foundations' | 'exam'; description: string; modules?: Module[] | null }

const fallbackPaths: LearningPath[] = [
  { id: 'foundations', title: 'Grundlagenfächer', category: 'foundations', description: 'Das technische Fundament für Ausbildung, Berufsschule und alle weiteren Lernschritte.', modules: [
    { title: 'Netzwerkgrundlagen', label: 'Grundlagenfach', description: 'Netzwerkmodelle, Protokolle, IP-Adressierung und grundlegende Netzwerkdienste sicher verstehen.' },
    { title: 'Hardwaregrundlagen', label: 'Grundlagenfach', description: 'Komponenten, Schnittstellen und das Zusammenspiel moderner Computersysteme kennenlernen.' },
  ]},
  { id: 'exam', title: 'Prüfungsvorbereitung', category: 'exam', description: 'Gezielt vorbereiten, Wissen festigen und mit einem klaren Plan durch alle Prüfungsphasen gehen.', modules: [
    { title: 'Prüfungsvorbereitung Teil 1', label: 'Prüfungsbereich', description: 'Gemeinsame Kernqualifikationen strukturiert wiederholen und prüfungsnah trainieren.' },
    { title: 'Prüfungsvorbereitung Abschlussprojekt', label: 'Projektarbeit', description: 'Von Projektantrag und Dokumentation bis zur Präsentation und zum Fachgespräch.' },
    { title: 'Prüfungsvorbereitung Teil 2 – FISI', label: 'FISI', description: 'Fachrichtungsspezifische Aufgaben für angehende Fachinformatiker Systemintegration.' },
  ]},
]

export const dynamic = 'force-dynamic'

export default async function HomePage() {
  const payload = await getPayload({ config })
  const result = await payload.find({ collection: 'learning-paths', sort: 'order', limit: 10 })
  const paths = (result.docs.length ? result.docs : fallbackPaths) as LearningPath[]

  return <>
    <div className="ambient ambient-one" /><div className="ambient ambient-two" />
    <header className="site-header">
      <a className="brand" href="#start"><span className="brand-mark">L</span><span>Lernraum</span></a>
      <nav className="nav" aria-label="Hauptnavigation"><a href="#lernpfade">Lernpfade</a><a href="#grundlagen">Grundlagen</a><a href="#pruefung">Prüfung</a><a className="nav-cta" href="/admin">CMS <span>↗</span></a></nav>
    </header>
    <main>
      <section className="hero" id="start">
        <div className="hero-copy"><div className="eyebrow"><span /> Verstehen. Anwenden. Bestehen.</div><h1>Fachinformatik,<br/><em>verständlich.</em></h1><p className="hero-intro">Strukturierte Lerninhalte für angehende Fachinformatiker – von den technischen Grundlagen bis zur erfolgreichen Abschlussprüfung.</p><div className="hero-actions"><a className="button button-primary" href="#lernpfade">Lernpfad wählen <span>↓</span></a><a className="text-link" href="#pruefung">Zur Prüfungsvorbereitung <span>→</span></a></div></div>
        <div className="hero-visual" aria-hidden="true"><div className="orbit orbit-one"/><div className="orbit orbit-two"/><div className="visual-card card-main"><span className="mini-label">Dein Lernweg</span><strong>Fachinformatik</strong><div className="card-progress"><i/></div><small>Schritt für Schritt zum Ziel</small></div><div className="visual-card card-float card-code"><span>⌘</span><small>Netzwerk</small></div><div className="visual-card card-float card-idea"><span>✓</span><small>Prüfung</small></div><div className="dot-grid"/></div>
      </section>
      <section className="section topics" id="lernpfade"><div className="section-heading"><div><span className="section-kicker">01 — Lernpfade</span><h2>Zwei Wege.<br/>Ein klares Ziel.</h2></div><p>Wähle zwischen technischen Grundlagen und gezielter Prüfungsvorbereitung. Alle Inhalte werden direkt im CMS gepflegt.</p></div>
        <div className="pathways">{paths.map((path, pathIndex) => <article key={path.id} className={`pathway ${path.category === 'exam' ? 'pathway-exam' : 'pathway-foundation'}`} id={path.category === 'exam' ? 'pruefung' : 'grundlagen'}><header className="pathway-header"><div><span className="pathway-index">Lernpfad {String(pathIndex + 1).padStart(2, '0')}</span><h3>{path.title}</h3></div><span className="pathway-count">{path.modules?.length ?? 0} Bereiche</span></header><p className="pathway-intro">{path.description}</p><div className="module-list">{path.modules?.map((module, moduleIndex) => <a className="module-card" href={module.href || '#kontakt'} key={module.id || `${path.id}-${moduleIndex}`}><span className="module-number">{String(moduleIndex + 1).padStart(2, '0')}</span><div><span className="tag">{module.label}</span><h4>{module.title}</h4><p>{module.description}</p></div><span className="module-arrow">↗</span></a>)}</div></article>)}</div>
      </section>
      <section className="section progress-section"><div className="section-heading light"><div><span className="section-kicker">02 — Orientierung</span><h2>Wissen aufbauen.<br/>Sicherheit gewinnen.</h2></div><p>Jede Einheit schafft Orientierung: Grundlagen verstehen, Zusammenhänge erkennen und anwenden.</p></div><div className="stats"><div className="stat"><strong>2</strong><span>Hauptlernpfade</span></div><div className="stat"><strong>{paths.reduce((sum, path) => sum + (path.modules?.length ?? 0), 0)}</strong><span>Lernbereiche</span></div><div className="stat"><strong>2</strong><span>Grundlagenfächer</span></div><div className="stat"><strong>3</strong><span>Prüfungsbereiche</span></div></div></section>
      <section className="quote-section"><p>„Nicht nur für die Prüfung lernen – sondern für das, <em>was danach kommt.</em>“</p><span>— Unser Lernziel</span></section>
      <section className="contact" id="kontakt"><div className="contact-inner"><span className="section-kicker">Inhalte verwalten</span><h2>Dein Lernraum.<br/>Immer <em>aktuell.</em></h2><p>Über das CMS können Lernpfade, Module und Beschreibungen jederzeit angepasst werden.</p><a className="button button-light" href="/admin">CMS öffnen <span>↗</span></a></div><div className="contact-shape" aria-hidden="true"><span/><span/><span/></div></section>
    </main>
    <footer><a className="brand" href="#start"><span className="brand-mark">L</span><span>Lernraum</span></a><p>Powered by Payload · 2026</p><div><a href="/admin">Administration ↗</a></div></footer>
  </>
}
