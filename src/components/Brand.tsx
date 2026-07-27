import Image from 'next/image'
import Link from 'next/link'

type Props = { href?: string; light?: boolean }

export function Brand({ href = '/', light = false }: Props) {
  return <Link className={`brand${light ? ' brand-light' : ''}`} href={href} aria-label="Lernraum Fachinformatik – Startseite">
    <span className="brand-logo"><Image src="/images/brand/ibb-logo.png" alt="IBB" width={170} height={88} priority /></span>
    <span className="brand-title"><strong>Lernraum</strong><small>Fachinformatik</small></span>
  </Link>
}
