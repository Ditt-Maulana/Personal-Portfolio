import { MetadataRoute } from 'next'

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: 'Portfolio Aditya Iman Maulana',
    short_name: 'Portfolio',
    description: 'Portfolio Aditya Iman Maulana: proyek, keahlian, dan kontak.',
    start_url: '/',
    display: 'standalone',
    background_color: '#020617',
    theme_color: '#a855f7',
    icons: [
      {
        src: '/icon-192x192.png',
        sizes: '192x192',
        type: 'image/png',
      },
      {
        src: '/icon-512x512.png',
        sizes: '512x512',
        type: 'image/png',
      },
    ],
  }
} 