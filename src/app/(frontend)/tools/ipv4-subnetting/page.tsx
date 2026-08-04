import type { Metadata } from 'next'
import Link from 'next/link'
import { SiteHeader } from '@/components/SiteHeader'
import { SubnetCalculator } from '@/components/SubnetCalculator'

export const metadata: Metadata = {
  title: 'IPv4-Subnetzrechner | Lernraum Fachinformatik',
  description: 'IPv4-Netze, Subnetzbereiche und Hostadressen berechnen.',
}

export default function Ipv4SubnettingPage() {
  return <><SiteHeader /><main>
    <section className="tools-hero"><div className="container"><nav className="breadcrumbs"><Link href="/">Startseite</Link><span>/</span><Link href="/tools">Tools</Link><span>/</span><span>IPv4-Subnetzrechner</span></nav><span className="section-kicker">Netzwerk-Werkzeug</span><h1>IPv4-Subnetzrechner</h1><p>IPv4-Netze und Subnetze berechnen und die zugehörigen Adressbereiche nachvollziehen.</p></div></section>
    <div className="container tools-grid"><SubnetCalculator version={4} /></div>
  </main></>
}
