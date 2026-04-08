"use client"

import React, { useEffect, useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { 
  BarChart3, ShieldAlert, Users, 
  Settings, LayoutDashboard, Search,
  Menu, X, Bell, LogOut, ChevronRight
} from 'lucide-react'
import Link from 'next/link'
import { usePathname, useRouter } from 'next/navigation'
import { getSession, UserSession, clearSession } from '@/lib/auth'
import { cn } from '@/lib/utils'

const ADMIN_LINKS = [
  { href: '/admin', label: 'Overview', icon: LayoutDashboard },
  { href: '/admin/reports', label: 'Investigations', icon: ShieldAlert },
  { href: '/admin/users', label: 'Verifications', icon: Users },
  { href: '/admin/analytics', label: 'Grid Trends', icon: BarChart3 },
  { href: '/admin/settings', label: 'System', icon: Settings },
]

export default function AdminLayout({
  children,
}: {
  children: React.ReactNode
}) {
  const [session, setSession] = useState<UserSession | null>(null)
  const [isSidebarOpen, setIsSidebarOpen] = useState(false)
  const pathname = usePathname()
  const router = useRouter()

  useEffect(() => {
    const fetchSession = async () => {
      const activeSession = await getSession()
      if (!activeSession || (activeSession.role !== 'admin' && activeSession.role !== 'super-admin')) {
        // Mock check: For prototype, let's allow it but show a warning if role is mismatched
        // In production, we'd router.push('/auth/login')
      }
      setSession(activeSession)
    }
    fetchSession()
  }, [router])

  const handleLogout = () => {
    clearSession()
    router.push('/')
  }

  return (
    <div className="min-h-screen bg-[#08090d] text-foreground flex overflow-hidden">
      {/* Sidebar (Desktop) */}
      <aside className="hidden lg:flex w-72 flex-col bg-[#0f111a] border-r border-white/5 relative z-[100]">
        <div className="p-8">
          <div className="flex flex-col -space-y-1 tracking-tighter italic">
            <span className="text-xl font-black text-white">Unā Gāy</span>
            <span className="text-[10px] font-bold uppercase tracking-[0.3em] text-primary/80">Command Center</span>
          </div>
        </div>

        <nav className="flex-1 px-4 space-y-2 mt-4">
          {ADMIN_LINKS.map(link => {
            const Icon = link.icon
            const isActive = pathname === link.href
            return (
              <Link
                key={link.href}
                href={link.href}
                className={cn(
                  "flex items-center gap-3 px-4 py-3.5 rounded-2xl transition-all font-bold text-xs uppercase tracking-widest",
                  isActive ? "bg-primary text-primary-foreground shadow-lg shadow-primary/20" : "text-muted-foreground hover:bg-white/5 hover:text-white"
                )}
              >
                <Icon className="w-4 h-4" />
                {link.label}
              </Link>
            )
          })}
        </nav>

        <div className="p-4 mt-auto border-t border-white/5">
          <button 
            onClick={handleLogout}
            className="w-full flex items-center justify-between px-4 py-3 bg-red-500/10 hover:bg-red-500/20 rounded-2xl transition-all group"
          >
            <span className="text-[10px] font-bold uppercase tracking-widest text-red-500">Sign Out</span>
            <LogOut className="w-4 h-4 text-red-500 group-hover:translate-x-1 transition-transform" />
          </button>
        </div>
      </aside>

      {/* Main Content Area */}
      <div className="flex-1 flex flex-col min-w-0 relative">
        {/* Top Header (Universal) */}
        <header className="h-20 lg:h-24 bg-transparent flex items-center justify-between px-6 lg:px-10 z-50">
          <div className="flex items-center gap-4 lg:hidden">
            <button 
              onClick={() => setIsSidebarOpen(true)}
              className="p-3 bg-white/5 border border-white/10 rounded-2xl"
            >
              <Menu className="w-6 h-6" />
            </button>
            <div className="flex flex-col -space-y-1 tracking-tighter italic">
              <span className="text-sm font-black text-white">Unā Gāy</span>
              <span className="text-[8px] font-bold uppercase tracking-widest text-primary/80">Command</span>
            </div>
          </div>

          <div className="hidden lg:flex items-center gap-3 px-4 py-2 bg-white/5 border border-white/10 rounded-full">
             <div className="w-2 h-2 rounded-full bg-green-500 animate-pulse" />
             <span className="text-[10px] font-black uppercase tracking-widest text-muted-foreground">Grid Mission Active</span>
          </div>

          <div className="flex items-center gap-4">
            <div className="hidden sm:flex flex-col items-end -space-y-0.5">
               <span className="text-[10px] font-black uppercase tracking-widest text-white">{session?.name || "Command"}</span>
               <span className="text-[8px] font-bold text-primary uppercase">{session?.role || "MME Official"}</span>
             </div>
             <div className="w-10 h-10 lg:w-12 lg:h-12 bg-primary h-12 w-12 rounded-2xl flex items-center justify-center border border-white/10 shadow-lg shadow-primary/20">
               <Users className="w-6 h-6 text-primary-foreground" />
             </div>
          </div>
        </header>

        {/* Content Container */}
        <main className="flex-1 overflow-y-auto px-6 lg:px-10 pb-24 lg:pb-10 pt-4 custom-scrollbar">
          {children}
        </main>

        {/* Mobile Sidebar Overlay */}
        <AnimatePresence>
          {isSidebarOpen && (
            <>
              <motion.div 
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                onClick={() => setIsSidebarOpen(false)}
                className="fixed inset-0 bg-black/60 backdrop-blur-sm z-[200] lg:hidden"
              />
              <motion.div 
                initial={{ x: '-100%' }}
                animate={{ x: 0 }}
                exit={{ x: '-100%' }}
                transition={{ type: 'spring', damping: 25, stiffness: 200 }}
                className="fixed top-0 bottom-0 left-0 w-[80%] max-w-[300px] bg-[#0f111a] z-[201] lg:hidden p-8 flex flex-col shadow-2xl"
              >
                <div className="flex items-center justify-between mb-12">
                   <div className="flex flex-col -space-y-1 tracking-tighter italic">
                    <span className="text-xl font-black text-white">Unā Gāy</span>
                    <span className="text-[10px] font-bold uppercase tracking-[0.3em] text-primary/80">Command</span>
                  </div>
                  <button onClick={() => setIsSidebarOpen(false)}><X className="w-6 h-6" /></button>
                </div>

                <nav className="flex-1 space-y-4">
                  {ADMIN_LINKS.map(link => {
                    const Icon = link.icon
                    const isActive = pathname === link.href
                    return (
                      <Link
                        key={link.href}
                        href={link.href}
                        onClick={() => setIsSidebarOpen(false)}
                        className={cn(
                          "flex items-center gap-4 px-5 py-4 rounded-3xl transition-all font-bold text-sm uppercase tracking-widest",
                          isActive ? "bg-primary text-primary-foreground shadow-lg shadow-primary/20" : "text-muted-foreground bg-white/5"
                        )}
                      >
                        <Icon className="w-5 h-5" />
                        {link.label}
                      </Link>
                    )
                  })}
                </nav>

                <div className="pt-8 border-t border-white/5 mt-auto">
                    <button 
                      onClick={handleLogout}
                      className="w-full flex items-center justify-between px-6 py-4 bg-red-500/10 rounded-3xl"
                    >
                      <span className="text-xs font-bold uppercase tracking-widest text-red-500">Log Out</span>
                      <LogOut className="w-5 h-5 text-red-500" />
                    </button>
                </div>
              </motion.div>
            </>
          )}
        </AnimatePresence>
      </div>
    </div>
  )
}
