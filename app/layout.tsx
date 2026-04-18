import type { Metadata } from 'next'
import { Syne, DM_Sans, Space_Mono } from 'next/font/google'
import './globals.css'

const syne = Syne({
  subsets: ['latin'],
  variable: '--font-syne',
  weight: ['400', '500', '600', '700', '800'],
  display: 'swap',
})

const dmSans = DM_Sans({
  subsets: ['latin'],
  variable: '--font-dm',
  weight: ['300', '400', '500', '600'],
  display: 'swap',
})

const spaceMono = Space_Mono({
  subsets: ['latin'],
  variable: '--font-mono',
  weight: ['400', '700'],
  display: 'swap',
})

export const metadata: Metadata = {
  title: 'GeoClimatiQ — Geospatial Climate Intelligence',
  description:
    'Real-time geospatial data analytics and climate informatics platform. Built with Open-Meteo, USGS, and OpenStreetMap.',
  keywords: [
    'geospatial analytics',
    'climate informatics',
    'weather dashboard',
    'earthquake map',
    'IIIT Sri City',
  ],
  authors: [{ name: 'GeoClimatiQ' }],
  openGraph: {
    title: 'GeoClimatiQ — Geospatial Climate Intelligence',
    description: 'Real-time climate analytics + interactive geospatial mapping',
    type: 'website',
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" className={`${syne.variable} ${dmSans.variable} ${spaceMono.variable}`}>
      <body>{children}</body>
    </html>
  )
}
