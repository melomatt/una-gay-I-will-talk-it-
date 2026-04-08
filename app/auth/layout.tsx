"use client"

import React from 'react'
import { motion } from 'framer-motion'
import { Shield } from 'lucide-react'
import Link from 'next/link'

export default function AuthLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <div className="min-h-screen bg-[#0f111a] flex flex-col relative overflow-hidden">
      {/* Dynamic Background Elements */}
      <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-primary/10 rounded-full blur-[120px] pointer-events-none" />
      <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] bg-primary/5 rounded-full blur-[100px] pointer-events-none" />
      
      {/* Branding Header */}
      <header className="p-8 flex justify-center z-10">
        <Link href="/" className="flex flex-col items-center gap-1 group">
          <div className="p-3 bg-primary/20 rounded-2xl border border-primary/20 group-hover:scale-110 transition-transform">
            <Shield className="w-6 h-6 text-primary" />
          </div>
          <div className="flex flex-col items-center -space-y-1 mt-2 tracking-tighter italic">
            <span className="text-xl font-black text-white">Unā Gāy</span>
            <span className="text-[10px] font-bold uppercase tracking-[0.3em] text-primary/80">I Will Talk It</span>
          </div>
        </Link>
      </header>

      {/* Auth Content Container */}
      <main className="flex-1 flex items-start justify-center px-6 z-10 pt-4 pb-20">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="w-full max-w-md"
        >
          {children}
        </motion.div>
      </main>

      {/* Footer Branding */}
      <footer className="p-8 text-center z-10">
        <p className="text-[10px] font-bold text-muted-foreground uppercase tracking-[0.2em] border-t border-white/5 pt-8">
          Bureau of Inspectorate • MME Liberia
        </p>
      </footer>
    </div>
  )
}
