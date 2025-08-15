import type { Metadata } from 'next'
import { Inter } from 'next/font/google'
import './globals.css'

const inter = Inter({ subsets: ['latin'] })

export const metadata: Metadata = {
  title: 'Portfolio — Aditya Iman Maulana',
  description: 'Portfolio Aditya Iman Maulana: proyek, keahlian, dan kontak.',
  keywords: ['portfolio', 'web developer', 'react', 'next.js', 'typescript', 'tailwind css'],
  authors: [{ name: 'Aditya Iman Maulana' }],
  creator: 'Aditya Iman Maulana',
  publisher: 'Aditya Iman Maulana',
  formatDetection: {
    email: false,
    address: false,
    telephone: false,
  },
  metadataBase: new URL('https://your-domain.com'),
  openGraph: {
    title: 'Portfolio — Aditya Iman Maulana',
    description: 'Portfolio Aditya Iman Maulana: proyek, keahlian, dan kontak.',
    url: 'https://your-domain.com',
    siteName: 'Portfolio Aditya Iman Maulana',
    images: [
      {
        url: '/og-image.jpg',
        width: 1200,
        height: 630,
        alt: 'Portfolio Aditya Iman Maulana',
      },
    ],
    locale: 'id_ID',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Portfolio — Aditya Iman Maulana',
    description: 'Portfolio Aditya Iman Maulana: proyek, keahlian, dan kontak.',
    images: ['/og-image.jpg'],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="id">
      <head>
        <link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.5.0/css/all.min.css" />
      </head>
      <body className={inter.className}>
        {children}
      </body>
    </html>
  )
} 