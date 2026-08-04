import type { Metadata } from 'next'
import Link from 'next/link'
import { SiteHeader } from '@/components/SiteHeader'
import { SubnetCalculator } from '@/components/SubnetCalculator'

export const metadata: Metadata = {
  title: 'IPv6-Subnetzrechner | Lernraum Fachinformatik',
  description: 'IPv6-Präfixe und Subnetzbereiche berechnen.',
}

export default function Ipv6SubnettingPage() {
  return <><SiteHeader /><main>
    <section className="tools-hero"><div className="container"><nav className="breadcrumbs"><Link href="/">Startseite</Link><span>/</span><Link href="/tools">Tools</Link><span>/</span><span>IPv6-Subnetzrechner</span></nav><span className="section-kicker">Netzwerk-Werkzeug</span><h1>IPv6-Subnetzrechner</h1><p>IPv6-Präfixe aufteilen und die daraus entstehenden Subnetzbereiche nachvollziehen.</p></div></section>
    <div className="container tools-grid"><SubnetCalculator version={6} /></div>
  </main></>
}
