'use client'

import { Button } from '@/components/ui/button'

export default function Error({ error, reset }: { error: Error & { digest?: string }, reset: () => void }) {
  return (
    <html>
      <body className="min-h-screen flex items-center justify-center p-8">
        <div className="glass-card max-w-lg text-center space-y-4">
          <h1 className="text-2xl font-bold text-white">Something went wrong</h1>
          <p className="text-gray-300 text-sm">{error?.message || 'An unexpected error occurred.'}</p>
          <Button variant="glow" onClick={() => reset()}>Try again</Button>
        </div>
      </body>
    </html>
  )
}

