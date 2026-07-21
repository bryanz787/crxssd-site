import type { Metadata } from 'next'
import { Space_Grotesk } from 'next/font/google'
import './globals.css'

const grotesk = Space_Grotesk({ subsets: ['latin'], variable: '--font-grotesk' })

export const metadata: Metadata = {
  title: 'crxssd — underground events',
  description: 'crxssd is an underground events brand.',
  openGraph: {
    title: 'crxssd — underground events',
    description: 'crxssd is an underground events brand.',
    images: ['/images/crxssd_chrome.png'],
    type: 'website',
  },
  metadataBase: new URL('https://crxssd.com'),
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={grotesk.variable}>
      <body className="font-[family-name:var(--font-grotesk)] antialiased">{children}</body>
    </html>
  )
}
