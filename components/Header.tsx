"use client"

import React, { useEffect, useState } from 'react'
import { Shield, Bell, Menu, User, LogOut, Key } from 'lucide-react'
import { cn } from '@/lib/utils'
import Link from 'next/link'
import { getSession, clearSession, UserSession } from '@/lib/auth'

export default function Header() {
  const [session, setSession] = useState<UserSession | null>(null)

  useEffect(() => {
    const fetchSession = async () => {
      const currentSession = await getSession()
      setSession(currentSession)
    }
    fetchSession()
  }, [])

  const handleLogout = () => {
    clearSession()
    window.location.reload()
  }

  return (
    <header className="fixed top-4 inset-x-4 z-[100] flex items-center justify-between px-6 py-3 glass-dark rounded-full border border-white/5 shadow-2xl">
      <Link href="/" className="flex items-center gap-2">
        <div className="p-1.5 bg-primary/20 rounded-lg">
          <Shield className="w-4 h-4 text-primary" />
        </div>
        <div className="flex flex-col -space-y-1">
          <span className="text-[10px] font-black uppercase tracking-[0.2em] text-foreground">Unā Gāy</span>
          <span className="text-[7px] font-bold uppercase tracking-widest text-primary/80">I Will Talk It</span>
        </div>
      </Link>

      <div className="absolute left-1/2 -translate-x-1/2">
        <h1 className="text-sm font-black tracking-[0.4em] uppercase bg-gradient-to-r from-primary via-primary-foreground to-primary/40 bg-clip-text text-transparent italic">
          ŭnā̄ gā̄ȳ
        </h1>
      </div>

      <div className="flex items-center gap-2 sm:gap-4">
        {session ? (
          <div className="flex items-center gap-3">
             <div className="hidden sm:flex flex-col items-end -space-y-0.5">
               <span className="text-[9px] font-black uppercase tracking-widest text-white">{session.name}</span>
               <Link href="/admin" className="text-[7px] font-bold text-primary uppercase hover:underline">
                 Admin Logic • {session.role}
               </Link>
             </div>
             <button 
               onClick={handleLogout}
               className="p-1.5 bg-white/5 rounded-full hover:bg-white/10 transition-colors"
             >
               <LogOut className="w-4 h-4 text-muted-foreground" />
             </button>
          </div>
        ) : (
          <div className="flex items-center gap-2">
            <Link 
              href="/auth/login"
              className="px-3 py-1.5 text-muted-foreground hover:text-white transition-colors"
            >
              <span className="text-[8px] font-black uppercase tracking-widest">Login</span>
            </Link>
            <Link 
              href="/auth/register"
              className="flex items-center gap-2 px-3 py-1.5 bg-primary text-primary-foreground rounded-full hover:scale-105 transition-all shadow-lg shadow-primary/20"
            >
              <Key className="w-3.5 h-3.5" />
              <span className="text-[8px] font-black uppercase tracking-widest">Register</span>
            </Link>
          </div>
        )}
      </div>
    </header>
  )
}
