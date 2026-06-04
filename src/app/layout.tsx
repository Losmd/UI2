import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'Astrology Search Network',
  description: 'Parallel API search interface with background monitoring',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body className="antialiased text-slate-200 min-h-screen selection:bg-purple-900 selection:text-white">
        <div className="fixed inset-0 z-[-1] bg-[url('https://www.transparenttextures.com/patterns/stardust.png')] opacity-20 pointer-events-none"></div>
        {children}
      </body>
    </html>
  )
}
