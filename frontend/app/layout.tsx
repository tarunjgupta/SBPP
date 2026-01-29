import './globals.css'
import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Startup Benefits Hub - Exclusive SaaS Deals for Startups',
  description: 'Access exclusive discounts and deals on premium SaaS tools. Help your startup save money and grow faster.',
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