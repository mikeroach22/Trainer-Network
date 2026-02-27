import type { Metadata } from 'next'
import { Inter } from 'next/font/google'
import './globals.css'
import Link from 'next/link'

const inter = Inter({ subsets: ['latin'] })

export const metadata: Metadata = {
  title: 'Bright.Blue Admin',
  description: 'Trainer Media Network Campaign Management',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body className={`${inter.className} bg-gray-50 text-gray-900 antialiased`}>
        <nav className="border-b border-gray-200 bg-white">
          <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4">
            <Link href="/campaigns" className="text-xl font-bold text-blue-600">
              Bright.Blue Admin
            </Link>
            <div className="flex gap-6 text-sm font-medium text-gray-600">
              <Link href="/campaigns" className="hover:text-blue-600">
                Campaigns
              </Link>
              <Link href="/campaigns/new" className="hover:text-blue-600">
                + New Campaign
              </Link>
            </div>
          </div>
        </nav>
        <main className="mx-auto max-w-7xl px-6 py-8">{children}</main>
      </body>
    </html>
  )
}
