import type { Metadata } from 'next'
import React from 'react'
import '../../../styles.css'

export const metadata: Metadata = {
  title: 'Lernraum – Fachinformatik verstehen',
  description: 'Lerninhalte für angehende Fachinformatiker.',
}

export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="de">
      <body>{children}</body>
    </html>
  )
}
