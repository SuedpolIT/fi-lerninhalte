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
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link href="https://fonts.googleapis.com/css2?family=Orbitron:wght@500;600;700;800&family=Rajdhani:wght@400;500;600;700&display=swap" rel="stylesheet" />
      </head>
      <body>{children}</body>
    </html>
  )
}
