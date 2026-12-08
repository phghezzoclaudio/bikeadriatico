import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'VeloVenice',
  description: 'Ride the Lagoon',
  manifest: '/manifest.json',
  themeColor: '#0F4C5C',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  )
}
