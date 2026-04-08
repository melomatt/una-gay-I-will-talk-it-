"use client"

import { motion } from "framer-motion"
import { AlertCircle, ArrowRight, ShieldCheck, Camera, MapPin, Info, ShieldAlert, Plus, Bell, Clock, ChevronRight } from "lucide-react"
import { cn } from "@/lib/utils"
import Link from "next/link"
import InteractiveMapHero from "@/components/InteractiveMapHero"

function StatCard({ label, value, color }: { label: string; value: string; color: string }) {
  return (
    <div className="glass-dark p-6 rounded-[2.5rem] border border-white/5 relative overflow-hidden group">
      <div className={cn("absolute -right-4 -bottom-4 w-20 h-20 opacity-10 rounded-full blur-2xl group-hover:scale-150 transition-all duration-700", color.replace('text-', 'bg-'))} />
      <p className="text-[10px] font-black uppercase tracking-[0.2em] text-muted-foreground mb-1 block">{label}</p>
      <p className={cn("text-3xl font-black tracking-tight", color)}>{value}</p>
    </div>
  )
}

function ActionCard({ title, description, icon: Icon }: { title: string; description: string; icon: any }) {
  return (
    <div className="glass p-8 rounded-[2.5rem] border border-white/10 group hover:scale-[1.02] transition-all duration-500 cursor-pointer relative overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-br from-primary/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
      <div className="relative z-10 flex justify-between items-center">
        <div className="space-y-2">
          <div className="flex items-center gap-3">
            <div className="p-3 bg-primary/20 rounded-2xl group-hover:bg-primary transition-colors">
              <Icon className="w-6 h-6 text-primary group-hover:text-primary-foreground" />
            </div>
            <h3 className="text-xl font-bold tracking-tight">{title}</h3>
          </div>
          <p className="text-xs text-muted-foreground leading-relaxed max-w-[200px]">{description}</p>
        </div>
        <div className="p-3 bg-secondary/30 rounded-2xl border border-white/5 group-hover:translate-x-1 transition-all">
          <ChevronRight className="w-5 h-5 text-muted-foreground" />
        </div>
      </div>
    </div>
  )
}

export default function Home() {
  return (
    <div className="pb-32 bg-background font-sans">
      {/* Refined Interactive Hero */}
      <InteractiveMapHero />

      <main className="px-6 pt-10 space-y-10 max-w-lg mx-auto">
        {/* Rapid Action Quick Link */}
        <section>
          <div className="flex justify-between items-center mb-6">
            <div>
              <h2 className="text-[10px] font-black uppercase tracking-[0.2em] text-primary">Operational Command</h2>
              <p className="text-xs text-muted-foreground mt-1 tracking-tight">Active mission control for environmental protection.</p>
            </div>
            <div className="p-2.5 bg-secondary/30 rounded-2xl flex items-center justify-center border border-white/5">
              <Plus className="w-5 h-5 text-primary" />
            </div>
          </div>
          
          <Link href="/report" className="block outline-none">
            <ActionCard 
              title="File a Report"
              description="Securely report illegal mining activities with photos and location data."
              icon={AlertCircle}
            />
          </Link>
        </section>

        {/* Galamsey-style Impact Stats */}
        <section className="animate-in slide-in-from-bottom-4 duration-1000">
          <div className="flex justify-between items-end mb-4 px-2">
            <h3 className="text-[10px] font-black uppercase tracking-[0.2em] text-primary">National Environmental Crisis</h3>
            <ShieldAlert className="w-4 h-4 text-primary opacity-50" />
          </div>
          
          <div className="grid grid-cols-3 gap-3">
            <div className="glass-dark p-4 rounded-[2rem] border-red-500/10 bg-red-500/5">
              <span className="text-xl font-black text-red-400 block mb-1">42%</span>
              <span className="text-[8px] font-bold text-muted-foreground uppercase leading-tight block">Water <br/>Pollution</span>
            </div>
            <div className="glass-dark p-4 rounded-[2rem] border-primary/10 bg-primary/5">
              <span className="text-xl font-black text-primary block mb-1">2.1k</span>
              <span className="text-[8px] font-bold text-muted-foreground uppercase leading-tight block">Hectares <br/>Lost</span>
            </div>
            <div className="glass-dark p-4 rounded-[2rem] border-white/5 bg-secondary/20">
              <span className="text-xl font-black text-foreground block mb-1">12</span>
              <span className="text-[8px] font-bold text-muted-foreground uppercase leading-tight block">Regions <br/>Affected</span>
            </div>
          </div>
          <p className="text-[9px] text-muted-foreground mt-3 px-2 italic font-medium">Source: National EPA 2024 Environment Audit</p>
        </section>

        {/* Stats Cluster */}
        <section className="grid grid-cols-2 gap-4">
          <StatCard label="My Reports" value="0" color="text-foreground" />
          <StatCard label="Alerts" value="24" color="text-primary" />
        </section>

        {/* Recent Discovery Activity */}
        <section className="space-y-6">
          <div className="flex justify-between items-center px-2">
            <h3 className="text-[10px] font-black uppercase tracking-[0.2em] text-primary">Recent Discoveries</h3>
            <span className="text-[10px] font-bold text-muted-foreground tracking-widest bg-secondary/30 px-3 py-1 rounded-full border border-white/5">MONROVIA GRID</span>
          </div>

          <div className="space-y-3">
            {[1, 2].map((i) => (
              <div key={i} className="glass-dark p-5 rounded-[2.5rem] border border-white/5 flex items-center justify-between group cursor-pointer hover:bg-secondary/40 transition-colors">
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 bg-secondary/50 rounded-2xl flex items-center justify-center border border-white/5">
                    <Clock className="w-5 h-5 text-muted-foreground" />
                  </div>
                  <div>
                    <h4 className="font-bold text-sm">River Dredging Detected</h4>
                    <p className="text-[10px] text-muted-foreground font-bold uppercase tracking-widest mt-0.5">St. Paul River Region</p>
                  </div>
                </div>
                <div className="p-2 bg-primary/10 rounded-xl group-hover:translate-x-1 transition-transform">
                  <ChevronRight className="w-4 h-4 text-primary" />
                </div>
              </div>
            ))}
          </div>
        </section>

        <section className="pb-10 pt-4">
          <div className="glass shadow-xl rounded-[2.5rem] p-8 border border-primary/20 bg-gradient-to-br from-primary/10 to-transparent relative overflow-hidden">
             <div className="absolute right-[-20px] top-[-20px] w-32 h-32 bg-primary/10 rounded-full blur-3xl" />
             <div className="relative z-10 text-center">
                <h3 className="text-xl font-bold mb-2">Ready to contribute?</h3>
                <p className="text-xs text-muted-foreground mb-6">Your data helps the MME secure Liberia's future wealth.</p>
                <Link href="/report" className="inline-block px-10 py-4 bg-primary text-primary-foreground font-bold text-xs rounded-full shadow-lg shadow-primary/20 active:scale-95 transition-all uppercase tracking-widest">
                  Begin Discovery
                </Link>
             </div>
          </div>
        </section>
      </main>
    </div>
  )
}
