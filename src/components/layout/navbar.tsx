'use client'

import Link from 'next/link'
import { useSession, signOut } from 'next-auth/react'
import { Button } from '@/components/ui/button'
import { GlassCard } from '@/components/ui/card'
import { Dumbbell, User, LogOut } from 'lucide-react'
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu'

export function Navbar() {
  const { data: session, status } = useSession()

  return (
    <nav className="fixed top-0 w-full z-50 p-4">
      <GlassCard className="flex items-center justify-between px-6 py-3">
        <Link href="/" className="flex items-center space-x-2">
          <Dumbbell className="h-8 w-8 text-blue-400" />
          <span className="text-xl font-bold gradient-text">TeleJact</span>
        </Link>

        <div className="flex items-center space-x-4">
          {status === 'loading' ? (
            <div className="w-8 h-8 rounded-full bg-white/20 animate-pulse" />
          ) : session ? (
            <>
              <Link href="/dashboard">
                <Button variant="glass" size="sm">
                  Dashboard
                </Button>
              </Link>
              <DropdownMenu>
                <DropdownMenuTrigger asChild>
                  <Button variant="ghost" size="icon" className="rounded-full">
                    <User className="h-5 w-5" />
                  </Button>
                </DropdownMenuTrigger>
                <DropdownMenuContent align="end" className="glass backdrop-blur-lg">
                  <DropdownMenuItem onClick={() => signOut()}>
                    <LogOut className="mr-2 h-4 w-4" />
                    Sign out
                  </DropdownMenuItem>
                </DropdownMenuContent>
              </DropdownMenu>
            </>
          ) : (
            <div className="flex space-x-2">
              <Link href="/auth/login">
                <Button variant="ghost" size="sm">
                  Login
                </Button>
              </Link>
              <Link href="/auth/signup">
                <Button variant="glow" size="sm">
                  Sign Up
                </Button>
              </Link>
            </div>
          )}
        </div>
      </GlassCard>
    </nav>
  )
}
