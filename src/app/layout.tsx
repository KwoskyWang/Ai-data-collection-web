import type { Metadata } from 'next'
import { Inter } from 'next/font/google'
import '@/app/globals.css'

const inter = Inter({ subsets: ['latin'] })

export const metadata: Metadata = {
  title: {
    default: 'Intelliocean - Real-World AI Data Collection in China',
    template: '%s | Intelliocean',
  },
  description:
    'We help AI, robotics, industrial vision, and automation teams collect custom real-world datasets from Chinese factories, BPO teams, and industrial scenarios.',
  keywords: [
    'AI data collection',
    'data annotation',
    'industrial vision data',
    'robotics data',
    'China data provider',
    'BPO data',
    'real-world AI data',
  ],
  authors: [{ name: 'Intelliocean Galaxy' }],
  openGraph: {
    title: 'Intelliocean - Real-World AI Data Collection in China',
    description:
      'Custom real-world datasets from Chinese factories, BPO teams, and industrial scenarios.',
    type: 'website',
    locale: 'en_US',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Intelliocean - Real-World AI Data Collection in China',
    description:
      'Custom real-world datasets from Chinese factories, BPO teams, and industrial scenarios.',
  },
  robots: {
    index: true,
    follow: true,
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body className={inter.className}>{children}</body>
    </html>
  )
}