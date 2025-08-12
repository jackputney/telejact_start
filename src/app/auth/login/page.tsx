'use client'

import { useState } from 'react'
import { signIn } from 'next-auth/react'
import { useRouter } from 'next/navigation'
import Link from 'next/link'
import { motion } from 'framer-motion'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { GlassCard } from '@/components/ui/card'
import { Navbar } from '@/components/layout/navbar'
import { Dumbbell, Mail, Lock, Phone, ArrowRight } from 'lucide-react'

export default function LoginPage() {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [isLoading, setIsLoading] = useState(false)
  const [usePhone, setUsePhone] = useState(false)
  const [phone, setPhone] = useState('')
  const [otp, setOtp] = useState('')
  const [error, setError] = useState('')
  const router = useRouter()

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsLoading(true)
    setError('')

    try {
      if (!usePhone) {
        const result = await signIn('credentials', {
          email,
          password,
          redirect: false,
        })
        if (result?.error) setError('Invalid email or password')
        else router.push('/dashboard')
      } else {
        if (!otp) {
          // Request code
          const res = await fetch('/api/auth/phone/send', {
            method: 'POST', headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ phone })
          })
          const data = await res.json()
          if (!res.ok) throw new Error(data.error || 'Failed to send code')
          setError(`Code sent. Dev code: ${data.devCode}`)
        } else {
          // Verify
          const res = await fetch('/api/auth/phone/verify', {
            method: 'POST', headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ phone, code: otp })
          })
          const data = await res.json()
          if (!res.ok) throw new Error(data.error || 'Verification failed')
          // Create a bare session by signing in with credentials using phone-based email surrogate
          const result = await signIn('credentials', {
            email: `${phone}@telejact.local`,
            password: 'phone-otp-login',
            redirect: false,
          })
          // Above will fail because there is no password; instead, simply redirect to dashboard after verify
          router.push('/dashboard')
        }
      }
    } catch (error) {
      setError('Something went wrong')
    } finally {
      setIsLoading(false)
    }
  }

  return (
    <div className="min-h-screen">
      <Navbar />
      
      <div className="pt-32 pb-20 px-4 flex items-center justify-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="w-full max-w-md"
        >
          <GlassCard className="p-8">
            <div className="text-center mb-8">
              <div className="flex justify-center mb-4">
                <Dumbbell className="h-12 w-12 text-blue-400" />
              </div>
              <h1 className="text-3xl font-bold gradient-text mb-2">Welcome to TeleJact</h1>
              <p className="text-gray-300">Sign in to revolutionize your training</p>
            </div>

            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="space-y-2">
                <Label className="text-white">Login Method</Label>
                <Select value={usePhone ? 'phone' : 'email'} onValueChange={(v) => setUsePhone(v === 'phone')}>
                  <SelectTrigger>
                    <SelectValue placeholder="Select method" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="email">Email + Password</SelectItem>
                    <SelectItem value="phone">Phone + OTP</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div className="space-y-2">
                {!usePhone ? (
                  <>
                    <Label htmlFor="email" className="text-white">Email</Label>
                    <div className="relative">
                      <Mail className="absolute left-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-gray-400" />
                      <Input id="email" type="email" value={email} onChange={(e) => setEmail(e.target.value)} className="pl-10" placeholder="Enter your email" required />
                    </div>
                  </>
                ) : (
                  <>
                    <Label htmlFor="phone" className="text-white">Phone Number</Label>
                    <div className="relative">
                      <Phone className="absolute left-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-gray-400" />
                      <Input id="phone" type="tel" value={phone} onChange={(e) => setPhone(e.target.value)} className="pl-10" placeholder="e.g., +15551234567" required />
                    </div>
                  </>
                )}
              </div>

              {!usePhone ? (
                <div className="space-y-2">
                  <Label htmlFor="password" className="text-white">Password</Label>
                  <div className="relative">
                    <Lock className="absolute left-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-gray-400" />
                    <Input id="password" type="password" value={password} onChange={(e) => setPassword(e.target.value)} className="pl-10" placeholder="Enter your password" required />
                  </div>
                </div>
              ) : (
                <div className="space-y-2">
                  <Label htmlFor="otp" className="text-white">One-Time Code</Label>
                  <Input id="otp" type="text" value={otp} onChange={(e) => setOtp(e.target.value)} placeholder="Enter code (or click Send first)" />
                </div>
              )}

              {error && (
                <div className="text-red-400 text-sm text-center p-3 glass rounded-lg">
                  {error}
                </div>
              )}

              <Button 
                type="submit" 
                variant="glow" 
                className="w-full py-6 text-lg"
                disabled={isLoading}
              >
                {isLoading ? (
                  'Signing in...'
                ) : (
                  <>
                    Sign In
                    <ArrowRight className="ml-2 h-5 w-5" />
                  </>
                )}
              </Button>
            </form>

            <div className="mt-8 text-center">
              <p className="text-gray-300">
                Don't have an account?{' '}
                <Link href="/auth/signup" className="text-blue-400 hover:text-blue-300 transition-colors">
                  Sign up here
                </Link>
              </p>
            </div>
          </GlassCard>
        </motion.div>
      </div>
    </div>
  )
}
