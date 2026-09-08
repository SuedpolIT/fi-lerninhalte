import type { Metadata } from 'next'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { Brand } from '@/components/Brand'
import { LessonCompleteNext } from '@/components/LessonCompleteNext'
import { LessonProgressControl } from '@/components/LessonProgressControl'
import { SiteHeader } from '@/components/SiteHeader'
import { systemIntegrationPartTwoContent } from '@/data/examPreparationPartTwoContent'
import { partTwoTitle, systemIntegrationPartTwoChapters, systemIntegrationPartTwoSections } from '@/data/examPreparationPaths'

type Props = { params: Promise<{ chapter: string }> }

const related: Record<string, { href: string; label: string }[]> = {
  'it-systeme-planen-konfigurieren': [
    { href: '/lernpfade/hardwaregrundlagen/7-hardware-speicher-7-1-schulung-speicher-pdf', label: 'Speicherarchitektur – Cache, RAM und Massenspeicher' },
    { href: '/lernpfade/hardwaregrundlagen/8-hardware-raid-8-1-schulung-raid-pdf', label: 'RAID – Grundlagen, Level und Betrieb' },
    { href: '/lernpfade/hardwaregrundlagen/10-backup-systeme-10-1-datensicherungskonzept-neu-pdf', label: 'Datensicherungskonzept und Wiederherstellung' },
    { href: '/lernpfade/hardwaregrundlagen/13-software-15-3-schulung-virtualisierung-pdf', label: 'Virtualisierung und virtuelle IT-Systeme' },
    { href: '/lernpfade/netzwerkgrundlagen/4-2-ipv4-aufbau-subnetting', label: 'IPv4 – Adressierung und Subnetting' },
    { href: '/lernpfade/netzwerkgrundlagen/7-1-vlan', label: 'VLAN – logische Netzsegmentierung' },
    { href: '/lernpfade/netzwerkgrundlagen/7-3-firewall-dmz', label: 'Firewall und DMZ' },
  ],
  'it-systeme-administrieren-betreiben': [
    { href: '/lernpfade/hardwaregrundlagen/13-software-15-2-schulung-betriebssysteme-pdf', label: 'Betriebssysteme, Kernel und Systemdienste' },
    { href: '/lernpfade/hardwaregrundlagen/10-backup-systeme-10-2-schulung-datensicherung-pdf', label: 'Datensicherung und Sicherungsmethoden' },
    { href: '/lernpfade/hardwaregrundlagen/8-hardware-raid-8-1-schulung-raid-pdf', label: 'RAID-Betrieb und Umgang mit Laufwerksausfällen' },
    { href: '/lernpfade/netzwerkgrundlagen/6-4-dns', label: 'DNS – Namensauflösung und typische Fehlerquellen' },
    { href: '/lernpfade/netzwerkgrundlagen/6-5-dhcp-nat-pat', label: 'DHCP sowie NAT und PAT' },
    { href: '/lernpfade/netzwerkgrundlagen/7-2-vpn', label: 'VPN – geschützte Verwaltungszugänge' },
    { href: '/lernpfade/netzwerkgrundlagen/7-3-firewall-dmz', label: 'Firewall, DMZ und kontrollierte Netzübergänge' },
  ],
  'speicherloesungen-integrieren-verwalten': [
    { href: '/lernpfade/hardwaregrundlagen/7-hardware-speicher-7-1-schulung-speicher-pdf', label: 'Speicherarchitektur – Cache, RAM und Massenspeicher' },
    { href: '/lernpfade/hardwaregrundlagen/7-hardware-speicher-7-2-schulung-speichermedien-pdf', label: 'HDD, SSD, Band und optische Speichermedien' },
    { href: '/lernpfade/hardwaregrundlagen/8-hardware-raid-8-1-schulung-raid-pdf', label: 'RAID – Level, Kapazität und Betrieb' },
    { href: '/lernpfade/hardwaregrundlagen/8-hardware-raid-8-2-moderne-speicherarchitekturen', label: 'Moderne und verteilte Speicherarchitekturen' },
    { href: '/lernpfade/hardwaregrundlagen/10-backup-systeme-10-2-schulung-datensicherung-pdf', label: 'Datensicherung und Sicherungsmethoden' },
  ],
  'automatisierte-systemverwaltung': [
    { href: '/lernpfade/hardwaregrundlagen/13-software-06-pseudocode', label: 'Pseudocode, Algorithmen und Kontrollstrukturen' },
    { href: '/lernpfade/hardwaregrundlagen/13-software-15-2-schulung-betriebssysteme-pdf', label: 'Betriebssysteme und Systemdienste' },
  ],
  'netzwerkprotokolle-auswaehlen-einsetzen': [
    { href: '/lernpfade/netzwerkgrundlagen/1-3-grundlagen-osi', label: 'OSI-Modell und Kapselung' },
    { href: '/lernpfade/netzwerkgrundlagen/5-2-tcp-udp', label: 'TCP und UDP' },
    { href: '/lernpfade/netzwerkgrundlagen/6-4-dns', label: 'DNS – Namensauflösung' },
    { href: '/lernpfade/netzwerkgrundlagen/6-5-dhcp-nat-pat', label: 'DHCP, NAT und PAT' },
    { href: '/lernpfade/netzwerkgrundlagen/3-7-arp-anfrage-reply', label: 'ARP – Anfrage und Antwort' },
  ],
  'netzwerkkomponenten-auswaehlen-konfigurieren': [
    { href: '/lernpfade/netzwerkgrundlagen/2-7-strukturierte-verkabelung', label: 'Strukturierte Verkabelung' },
    { href: '/lernpfade/netzwerkgrundlagen/3-5-switching', label: 'Switching und Weiterleitungsentscheidungen' },
    { href: '/lernpfade/netzwerkgrundlagen/3-6-spanning-tree-protocol', label: 'Spanning Tree und redundante Layer-2-Pfade' },
    { href: '/lernpfade/netzwerkgrundlagen/2-6-wlan', label: 'WLAN – Ausbreitung, Frequenzbänder und Planung' },
    { href: '/lernpfade/netzwerkgrundlagen/7-1-vlan', label: 'VLAN – logische Segmentierung' },
  ],
  'it-sicherheit-in-netzwerken': [
    { href: '/lernpfade/netzwerkgrundlagen/7-1-vlan', label: 'VLAN als Grundlage der Segmentierung' },
    { href: '/lernpfade/netzwerkgrundlagen/7-2-vpn', label: 'VPN – geschützte Verbindungen' },
    { href: '/lernpfade/netzwerkgrundlagen/7-3-firewall-dmz', label: 'Firewall, Regeln und DMZ' },
    { href: '/lernpfade/hardwaregrundlagen/13-software-15-4-schadsoftware-pdf', label: 'Schadsoftware und Schutzmaßnahmen' },
  ],
  'netzwerkbetrieb-verfuegbarkeit': [
    { href: '/lernpfade/netzwerkgrundlagen/2-4-kabelfehler', label: 'Kabelfehler erkennen und Messergebnisse auswerten' },
    { href: '/lernpfade/netzwerkgrundlagen/3-6-spanning-tree-protocol', label: 'Spanning Tree und Konvergenz' },
    { href: '/lernpfade/netzwerkgrundlagen/4-6-routing', label: 'Routing und Pfadauswahl' },
    { href: '/lernpfade/netzwerkgrundlagen/6-4-dns', label: 'DNS-Fehlersuche' },
  ],
  'sicherheit-gesundheitsschutz-arbeit': [
    { href: '/lernpfade/hardwaregrundlagen/2-periepherie-eingabegerate-2-1-tastatur-maus-pdf', label: 'Ergonomische Eingabegeräte und Arbeitsplatzgestaltung' },
    { href: '/lernpfade/hardwaregrundlagen/11-stromversorgung-11-1-schulung-netzteil-pdf', label: 'PC-Stromversorgung und elektrische Anschlüsse' },
    { href: '/lernpfade/hardwaregrundlagen/12-usv-12-1-unterbrechungsfreie-stromversorgung-pdf', label: 'USV und sicherer Umgang mit Stromausfällen' },
  ],
  umweltschutz: [
    { href: '/lernpfade/hardwaregrundlagen/11-stromversorgung-11-1-schulung-netzteil-pdf', label: 'Netzteil, Wirkungsgrad und Leistungsaufnahme' },
    { href: '/lernpfade/hardwaregrundlagen/12-usv-12-2-usv-berechnungen', label: 'USV – Leistung und Energie berechnen' },
    { href: '/lernpfade/hardwaregrundlagen/7-hardware-speicher-7-2-schulung-speichermedien-pdf', label: 'Speichermedien und ihre Einsatzbereiche' },
  ],
  'vernetztes-zusammenarbeiten': [
    { href: '/lernpfade/netzwerkgrundlagen/1-1-grundlagen-ausdehnung', label: 'Netzwerkbestandteile und gemeinsame Ressourcen' },
    { href: '/lernpfade/netzwerkgrundlagen/6-3-application-layer', label: 'Anwendungsprotokolle und netzbasierte Dienste' },
    { href: '/lernpfade/netzwerkgrundlagen/7-2-vpn', label: 'Sicherer Fernzugriff über VPN' },
  ],
}

export function generateStaticParams() {
  return systemIntegrationPartTwoChapters.map((chapter) => ({ chapter: chapter.slug }))
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { chapter: slug } = await params
  const chapter = systemIntegrationPartTwoChapters.find((item) => item.slug === slug)
  return { title: chapter ? `${chapter.title} | Abschlussprüfung Teil 2 Systemintegration` : 'Kapitel nicht gefunden' }
}

export default async function SystemIntegrationPartTwoChapterPage({ params }: Props) {
  const { chapter: slug } = await params
  const index = systemIntegrationPartTwoChapters.findIndex((item) => item.slug === slug)
  const chapter = systemIntegrationPartTwoChapters[index]
  if (!chapter) notFound()
  const content = systemIntegrationPartTwoContent[slug]
  const previous = systemIntegrationPartTwoChapters[index - 1]
  const next = systemIntegrationPartTwoChapters[index + 1]

  return <><SiteHeader /><main className="lesson-layout container">
    <aside className="lesson-sidebar"><Link className="sidebar-back" href="/lernpfade/pruefungsvorbereitung-teil-2/systemintegration">← Systemintegration</Link><nav className="sidebar-exam-navigation" aria-label="Kapitelnavigation">{systemIntegrationPartTwoSections.map((section, sectionIndex) => <section className="sidebar-exam-group" key={section.slug} aria-labelledby={`sidebar-${section.slug}`}><header><span>Prüfungsbereich {String(sectionIndex + 1).padStart(2, '0')}</span><strong id={`sidebar-${section.slug}`}>{section.title}</strong></header>{section.chapters.map((sectionChapter) => { const item = systemIntegrationPartTwoChapters.find((entry) => entry.slug === sectionChapter.slug); return item ? <Link className={item.slug === slug ? 'is-active' : undefined} href={`/lernpfade/pruefungsvorbereitung-teil-2/systemintegration/${item.slug}`} key={item.slug}>{item.number} · {item.title}</Link> : null })}</section>)}</nav></aside>
    <article className="lesson-content"><nav className="breadcrumbs"><Link href="/">Startseite</Link><span>/</span><Link href="/lernpfade/pruefungsvorbereitung-teil-2">Prüfungsvorbereitung Teil 2</Link><span>/</span><Link href="/lernpfade/pruefungsvorbereitung-teil-2/systemintegration">Systemintegration</Link><span>/</span><span>Kapitel {chapter.number}</span></nav><span className="section-kicker">{partTwoTitle} · Kapitel {chapter.number}</span><h1>{chapter.title}</h1>{content && <LessonProgressControl learningPath="pruefungsvorbereitung-teil-2-systemintegration" slug={chapter.slug} title={chapter.title} />}
      {content ? <div className="reviewed-content"><div className="reviewed-status"><strong>Am ZPA-Prüfungskatalog ausgerichtet</strong><span>Stand: {content.reviewedOn}</span></div><p className="lesson-lead">{content.intro}</p>
        {content.sections.map((section) => <section className="content-section" key={section.heading}><h2>{section.heading}</h2>{section.paragraphs?.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}{section.bullets && <ul>{section.bullets.map((bullet) => <li key={bullet}>{bullet}</li>)}</ul>}{section.timeline && <div className="content-timeline">{section.timeline.map((entry) => <div key={entry.label}><strong>{entry.label}</strong><p>{entry.text}</p></div>)}</div>}{section.table && <div className="lesson-table-wrap"><table><thead><tr>{section.table.headers.map((header) => <th key={header}>{header}</th>)}</tr></thead><tbody>{section.table.rows.map((row, rowIndex) => <tr key={rowIndex}>{row.map((cell, cellIndex) => <td key={cellIndex}>{cell}</td>)}</tr>)}</tbody></table></div>}</section>)}
        {related[slug]?.length > 0 && <section className="content-section related-learning-links"><h2>Passende Grundlagen vertiefen</h2><p>Diese bestehenden Lernseiten erklären wichtige technische Teilthemen ausführlicher:</p><ul>{related[slug].map((link) => <li key={link.href}><Link href={link.href}><span>{link.label}</span><strong aria-hidden="true">→</strong></Link></li>)}</ul></section>}
      </div> : <div className="reviewed-content"><div className="reviewed-status"><strong>Kapitel nach ZPA-Prüfungskatalog</strong><span>{chapter.sectionTitle}</span></div><p className="lesson-lead">Die fachliche Ausarbeitung dieses Kapitels erfolgt im nächsten Schritt auf Grundlage der im ZPA-Prüfungskatalog zugeordneten Themenkreise.</p></div>}
      <nav className="lesson-pagination" aria-label="Seitennavigation">{previous ? <Link href={`/lernpfade/pruefungsvorbereitung-teil-2/systemintegration/${previous.slug}`}><small>Zurück</small><span>{previous.title}</span></Link> : <Link href="/lernpfade/pruefungsvorbereitung-teil-2/systemintegration"><small>Zurück</small><span>Kapitelübersicht</span></Link>}{next ? content ? <LessonCompleteNext learningPath="pruefungsvorbereitung-teil-2-systemintegration" slug={chapter.slug} nextHref={`/lernpfade/pruefungsvorbereitung-teil-2/systemintegration/${next.slug}`} nextTitle={next.title} /> : <Link href={`/lernpfade/pruefungsvorbereitung-teil-2/systemintegration/${next.slug}`}><small>Weiter</small><span>{next.title}</span></Link> : <Link href="/lernpfade/pruefungsvorbereitung-teil-2/systemintegration"><small>Zur Übersicht</small><span>Alle Kapitel</span></Link>}</nav>
    </article>
  </main><footer><div className="container footer-inner"><Brand href="/" light /><p>Schriftliche Abschlussprüfung Teil 2 · Systemintegration</p><Link href="/lernpfade/pruefungsvorbereitung-teil-2/systemintegration">Alle Kapitel</Link></div></footer></>
}
