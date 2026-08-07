import type { Metadata } from 'next'
import React from 'react'
import '../../../styles.css'

export const metadata: Metadata = {
  title: 'Lernraum – Fachinformatik verstehen',
  description: 'Lerninhalte für angehende Fachinformatiker.',
}

export default function Layout({ children }: { children: React.ReactNode }) {
  const themeScript = `(function(){try{var saved=localStorage.getItem('lernraum-theme');var theme=saved==='dark'||saved==='light'?saved:(matchMedia('(prefers-color-scheme: dark)').matches?'dark':'light');document.documentElement.dataset.theme=theme;document.documentElement.style.colorScheme=theme}catch(e){}})()`
  return (
    <html lang="de" suppressHydrationWarning>
      <head><script dangerouslySetInnerHTML={{ __html: themeScript }} /></head>
      <body>{children}</body>
    </html>
  )
}
