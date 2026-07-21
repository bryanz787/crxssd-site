import type { Metadata } from 'next'
import { Space_Grotesk } from 'next/font/google'
import { SpeedInsights } from '@vercel/speed-insights/next'
import { Analytics } from '@vercel/analytics/react'
import './globals.css'

const grotesk = Space_Grotesk({ subsets: ['latin'], variable: '--font-grotesk' })

export const metadata: Metadata = {
  title: 'crxssd — coming soon',
  description: 'crxssd is Vancouver based group dedicated to curating events and experiences that bring new experiences to the city.',
  openGraph: {
    title: 'crxssd — coming soon',
    description: 'crxssd is Vancouver based group dedicated to curating events and experiences that bring new experiences to the city.',
    images: ['/images/crxssd_chrome.png'],
    type: 'website',
  },
  metadataBase: new URL('https://crxssd.com'),
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={grotesk.variable}>
      <body className="font-[family-name:var(--font-grotesk)] antialiased">
        {children}
        <SpeedInsights />
        <Analytics />
      </body>
    </html>
  )
}
