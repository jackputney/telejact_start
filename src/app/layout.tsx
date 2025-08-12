import type { Metadata } from 'next'
import { Inter } from 'next/font/google'
import './globals.css'
import { Providers } from './providers'
import { LavaLampBackground } from '@/components/ui/lava-lamp-background'

const inter = Inter({ subsets: ['latin'] })

export const metadata: Metadata = {
  title: 'TeleJact - AI-Powered Fitness Coaching',
  description: 'Transform your training with intelligent AI coaching for athletes and bodybuilders.',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" className="dark">
      <body className={`${inter.className} min-h-screen relative`}>
        <LavaLampBackground />
        <Providers>
          {children}
        </Providers>
      </body>
    </html>
  )
}
