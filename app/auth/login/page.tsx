"use client"

import React, { useState, Suspense } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Mail, ArrowRight, Loader2, CheckCircle2, ShieldCheck } from 'lucide-react'
import { useRouter, useSearchParams } from 'next/navigation'
import Link from 'next/link'
import { requestMagicLink, verifyOtp, getSession } from '@/lib/auth'

function LoginContent() {
  const [email, setEmail] = useState('')
  const [step, setStep] = useState<'email' | 'otp' | 'success'>('email')
  const [otp, setOtp] = useState(['', '', '', '', '', '', '', '']) 
  const [isLoading, setIsLoading] = useState(false)
  const [error, setError] = useState('')
  const router = useRouter()
  const searchParams = useSearchParams()
  const returnTo = searchParams.get('returnTo')
  const isReportingGate = returnTo === '/report'

  const handleSendMagicLink = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!email) return
    setIsLoading(true)
    setError('')
    try {
      await requestMagicLink(email)
      setStep('otp')
    } catch (err: any) {
      setError(err.message)
    } finally {
      setIsLoading(false)
    }
  }

  const handleOtpChange = (index: number, value: string) => {
    if (value.length > 1) return
    const newOtp = [...otp]
    newOtp[index] = value
    setOtp(newOtp)
    
    // Auto-focus next input
    if (value && index < 7) {
      const nextInput = document.getElementById(`otp-${index + 1}`)
      nextInput?.focus()
    }
  }

  const handleVerifyOtp = async () => {
    if (otp.some(v => !v)) return
    setIsLoading(true)
    setError('')
    try {
      await verifyOtp(email, otp.join(''))
      setStep('success')
      
      // Fetch fresh session to determine role-based redirect
      const session = await getSession()
      console.log("TACTICAL TRACE: User data detected:", { id: session?.id, role: session?.role })
      
      const isAdmin = session?.role === 'admin' || session?.role === 'super-admin'
      const destination = returnTo || (isAdmin ? '/admin' : '/')
      
      console.log("TACTICAL TRACE: Routing destination calculated:", destination)

      setTimeout(() => {
        router.push(destination)
      }, 1000)
    } catch (err: any) {
      setError(err.message)
    } finally {
      setIsLoading(false)
    }
  }

  return (
    <div className="space-y-8">
      <div className="text-center space-y-2">
        <h2 className="text-3xl font-black tracking-tight text-white">Welcome Back</h2>
        <p className="text-sm text-muted-foreground font-medium">Access your secure investigative dashboard.</p>
      </div>

      <AnimatePresence>
        {isReportingGate && !error && (
          <motion.div 
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            className="p-4 bg-primary/10 border border-primary/20 rounded-2xl flex items-center gap-3 mb-4"
          >
            <ShieldCheck className="w-5 h-5 text-primary" />
            <p className="text-[10px] font-black text-primary uppercase tracking-widest">
              SECURE IDENTITY VERIFICATION REQUIRED FOR REPORTING
            </p>
          </motion.div>
        )}
        {error && (
          <motion.div 
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="p-4 bg-red-500/10 border border-red-500/20 rounded-2xl flex items-center gap-3"
          >
            <ShieldCheck className="w-5 h-5 text-red-500 rotate-180" />
            <p className="text-[10px] font-black text-red-500 uppercase tracking-widest">
              {error}
            </p>
          </motion.div>
        )}
      </AnimatePresence>

      <AnimatePresence mode="wait">
        {step === 'email' && (
          <motion.form 
            key="email"
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
            onSubmit={handleSendMagicLink}
            className="space-y-6"
          >
            <div className="space-y-2">
              <label className="text-[10px] font-black uppercase tracking-[0.2em] text-primary ml-1">Email or Phone</label>
              <div className="relative group">
                <div className="absolute left-4 top-1/2 -translate-y-1/2 text-muted-foreground group-focus-within:text-primary transition-colors">
                  <Mail className="w-5 h-5" />
                </div>
                <input 
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Enter your email address"
                  required
                  className="w-full h-14 pl-12 pr-4 bg-white/5 border border-white/10 rounded-2xl text-sm focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary/50 transition-all placeholder:text-muted-foreground/30"
                />
              </div>
            </div>

            <button 
              disabled={isLoading}
              className="w-full h-14 bg-primary text-primary-foreground rounded-2xl font-black text-xs uppercase tracking-widest hover:scale-[1.02] active:scale-[0.98] transition-all flex items-center justify-center gap-2 shadow-lg shadow-primary/20 disabled:opacity-50"
            >
              {isLoading ? <Loader2 className="w-5 h-5 animate-spin" /> : <>Send Magic Link <ArrowRight className="w-4 h-4" /></>}
            </button>
          </motion.form>
        )}

        {step === 'otp' && (
          <motion.div 
            key="otp"
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
            className="space-y-8"
          >
            <div className="text-center">
              <p className="text-xs text-muted-foreground">We sent an 8-digit code to</p>
              <p className="text-xs font-bold text-white mt-1">{email}</p>
            </div>

            <div className="grid grid-cols-4 sm:grid-cols-8 gap-2">
              {otp.map((digit, index) => (
                <input 
                  key={index}
                  id={`otp-${index}`}
                  type="text"
                  maxLength={1}
                  value={digit}
                  onChange={(e) => handleOtpChange(index, e.target.value)}
                  className="w-full h-12 text-center text-lg font-bold bg-white/5 border border-white/10 rounded-xl focus:outline-none focus:ring-2 focus:ring-primary/20 text-white"
                />
              ))}
            </div>

            <button 
              onClick={handleVerifyOtp}
              disabled={isLoading || otp.some(v => !v)}
              className="w-full h-14 bg-primary text-primary-foreground rounded-2xl font-black text-xs uppercase tracking-widest transition-all disabled:opacity-50"
            >
              {isLoading ? <Loader2 className="w-5 h-5 animate-spin mx-auto" /> : "Verify & Access"}
            </button>

            <button 
              onClick={() => setStep('email')}
              className="w-full text-[10px] font-black uppercase tracking-widest text-muted-foreground hover:text-white transition-colors"
            >
              Change Email
            </button>
          </motion.div>
        )}

        {step === 'success' && (
          <motion.div 
            key="success"
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            className="flex flex-col items-center justify-center py-10 space-y-6"
          >
            <div className="w-20 h-20 bg-green-500/20 rounded-full flex items-center justify-center border border-green-500/30">
              <ShieldCheck className="w-10 h-10 text-green-500" />
            </div>
            <div className="text-center">
              <h3 className="text-xl font-black text-white italic">Access Granted</h3>
              <p className="text-xs text-muted-foreground mt-2 font-medium">Securing session and redirecting...</p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <div className="text-center pt-8 border-t border-white/5">
        <p className="text-xs text-muted-foreground font-medium">
          New to Unā Gāy?{" "}
          <Link href="/auth/register" className="text-primary font-bold hover:underline">
            Create an Account
          </Link>
        </p>
      </div>
    </div>
  )
}

export default function LoginPage() {
  return (
    <Suspense fallback={<div className="flex items-center justify-center py-20"><Loader2 className="w-8 h-8 text-primary animate-spin" /></div>}>
      <LoginContent />
    </Suspense>
  )
}
