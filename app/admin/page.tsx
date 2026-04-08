"use client"

import React from 'react'
import { motion } from 'framer-motion'
import { 
  ShieldAlert, Users, TrendingUp, 
  MapPin, Clock, ArrowRight,
  TrendingDown, Activity, AlertTriangle,
  ChevronRight
} from 'lucide-react'
import { cn } from '@/lib/utils'
import Link from 'next/link'

function CommandStat({ label, value, trend, icon: Icon, color }: { label: string; value: string; trend: string; icon: any; color: string }) {
  return (
    <div className="glass-dark p-6 rounded-[2.5rem] border border-white/5 relative overflow-hidden group">
      <div className={cn("absolute -right-4 -bottom-4 w-20 h-20 opacity-10 rounded-full blur-2xl group-hover:scale-150 transition-all duration-700", color.replace('text-', 'bg-'))} />
      <div className="flex justify-between items-start mb-4">
        <div className={cn("p-3 rounded-2xl", color.replace('text-', 'bg-') + '/20')}>
          <Icon className={cn("w-5 h-5", color)} />
        </div>
        <div className="flex items-center gap-1 text-[10px] font-black uppercase tracking-tighter text-green-400">
           <TrendingUp className="w-3 h-3" />
           {trend}
        </div>
      </div>
      <div>
        <h4 className="text-[10px] font-black uppercase tracking-[0.2em] text-muted-foreground mb-1">{label}</h4>
        <p className="text-3xl font-black tracking-tight text-white">{value}</p>
      </div>
    </div>
  )
}

import { createClient } from '@/lib/supabase/client'
import { useEffect, useState } from 'react'

export default function AdminDashboard() {
  const [reports, setReports] = useState<any[]>([])
  const [stats, setStats] = useState({ active: 0, pending: 0, highImpact: 0 })
  const [isLoading, setIsLoading] = useState(true)
  const supabase = createClient()

  useEffect(() => {
    fetchDashboardData()
    
    // Real-time subscription
    const channel = supabase
      .channel('schema-db-changes')
      .on('postgres_changes', { event: '*', schema: 'public', table: 'reports' }, () => {
        fetchDashboardData()
      })
      .subscribe()

    return () => { supabase.removeChannel(channel) }
  }, [])

  const fetchDashboardData = async () => {
    setIsLoading(true)
    const { data: allReports } = await supabase
      .from('reports')
      .select('*')
      .order('created_at', { ascending: false })

    if (allReports) {
      setReports(allReports)
      const active = allReports.filter(r => r.status === 'investigating').length
      const pending = allReports.filter(r => r.status === 'pending').length
      const highImpact = allReports.filter(r => r.impact_level === 'high').length
      setStats({ active, pending, highImpact })
    }
    setIsLoading(false)
  }

  const updateStatus = async (id: string, status: string) => {
    await supabase.from('reports').update({ status }).eq('id', id)
    fetchDashboardData()
  }
    return (
      <div className="space-y-10">
        {/* Tactical Overview */}
        <section>
          <div className="flex justify-between items-end mb-8 px-2">
            <div>
              <h2 className="text-[10px] font-black uppercase tracking-[0.2em] text-primary mb-1">MME Tactical Grid</h2>
              <h1 className="text-4xl font-extrabold tracking-tighter text-white italic underline decoration-primary decoration-4 underline-offset-4">Mission Overview</h1>
            </div>
            <div className="hidden sm:flex items-center gap-4 text-[10px] font-black uppercase tracking-widest text-muted-foreground">
               <span className="flex items-center gap-2"><div className="w-2 h-2 rounded-full bg-primary" /> {isLoading ? 'SYNCING...' : 'LIVE TELEMETRY'}</span>
               <span className="flex items-center gap-2"><div className="w-1.5 h-1.5 rounded-full bg-white/20" /> GRID: LIBERIA_MME_1.0</span>
            </div>
          </div>
  
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            <CommandStat label="Active Missions" value={stats.active.toString()} trend="+?%" icon={ShieldAlert} color="text-primary" />
            <CommandStat label="Pending Triage" value={stats.pending.toString()} trend="NEW" icon={Users} color="text-orange-400" />
            <CommandStat label="High Impact Risks" value={stats.highImpact.toString()} trend="CRITICAL" icon={AlertTriangle} color="text-red-500" />
            <CommandStat label="Success Rate" value="94%" trend="STABLE" icon={Activity} color="text-green-500" />
          </div>
        </section>
  
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-10">
          {/* Liberia Heatmap Mock */}
          <section className="lg:col-span-2 space-y-6">
            <div className="flex justify-between items-center px-4">
              <h3 className="text-[10px] font-black uppercase tracking-[0.2em] text-primary">Regional Activity Cluster</h3>
              <button className="text-[10px] font-bold text-muted-foreground uppercase tracking-widest hover:text-white transition-colors">Expand Intelligence</button>
            </div>
            
            <div className="relative w-full aspect-[16/10] bg-[#0c0d14] rounded-[3.5rem] border border-white/5 overflow-hidden flex items-center justify-center p-8">
               {/* Simple Abstract SVG Map */}
               <svg viewBox="0 0 500 500" className="w-full h-full text-white/5 fill-current">
                  <path d="M120,80 L400,100 L450,250 L420,400 L250,450 L100,420 L50,300 L80,150 Z" />
               </svg>
               
               {/* Heatmap Blobs for reports */}
               {reports.map((r, i) => (
                 <div 
                   key={r.id} 
                   className="absolute w-2.5 h-2.5 bg-primary rounded-full shadow-lg shadow-primary/40 animate-pulse cursor-pointer group"
                   style={{ 
                     top: `${((r.location?.lat - 4) / 5) * 100}%`, // Basic norm for Liberia lat
                     left: `${((r.location?.lng + 11) / 4) * 100}%` // Basic norm for Liberia lng
                   }}
                 >
                    <div className="glass-dark px-3 py-2 rounded-xl border border-white/10 hidden group-hover:block absolute bottom-full mb-2 -translate-x-1/2 left-1/2 whitespace-nowrap z-50">
                      <p className="text-[8px] font-black uppercase text-primary">{r.category}</p>
                    </div>
                 </div>
               ))}
  
               <div className="absolute bottom-10 right-10 flex items-center gap-3 glass-dark px-6 py-3 rounded-full border border-white/5">
                  <div className="flex items-center gap-1.5">
                     <div className="w-2 h-2 rounded-full bg-red-500" />
                     <span className="text-[8px] font-bold uppercase text-muted-foreground tracking-tighter">Critical Zone</span>
                  </div>
                  <div className="w-[1px] h-3 bg-white/10" />
                  <div className="flex items-center gap-1.5">
                     <div className="w-2 h-2 rounded-full bg-primary" />
                     <span className="text-[8px] font-bold uppercase text-muted-foreground tracking-tighter">Monitoring</span>
                  </div>
               </div>
            </div>
          </section>
  
          {/* Priority Mission Queue */}
          <section className="space-y-6">
            <div className="flex justify-between items-center px-4">
              <h3 className="text-[10px] font-black uppercase tracking-[0.2em] text-primary">Action Queue</h3>
              <span className="text-[8px] bg-red-500 text-white px-2 py-0.5 rounded-full font-black uppercase">{stats.pending} Pending</span>
            </div>
  
            <div className="space-y-4 max-h-[600px] overflow-y-auto pr-2 custom-scrollbar">
              {reports.slice(0, 5).map((r) => (
                <div key={r.id} className="glass-dark p-5 rounded-[2.5rem] border border-white/5 hover:bg-secondary/40 transition-colors group">
                  <div className="flex justify-between items-start mb-4">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 bg-primary/20 rounded-2xl flex items-center justify-center border border-primary/20">
                        <ShieldAlert className={cn("w-5 h-5", r.impact_level === 'high' ? 'text-red-500' : 'text-primary')} />
                      </div>
                      <div>
                        <h4 className="font-bold text-sm line-clamp-1 capitalize">{r.category.replace('_', ' ')}</h4>
                        <p className="text-[9px] text-muted-foreground uppercase font-black tracking-widest mt-0.5">{r.location?.name || 'Inland Grid'}</p>
                      </div>
                    </div>
                    <div className={cn("px-2.5 py-1 rounded-full border", 
                      r.status === 'pending' ? 'bg-orange-400/10 border-orange-400/20 text-orange-400' : 'bg-green-500/10 border-green-500/20 text-green-500'
                    )}>
                       <span className="text-[8px] font-black uppercase tracking-widest">{r.status}</span>
                    </div>
                  </div>
                  <div className="flex justify-between items-center text-[10px] border-t border-white/5 pt-4">
                    <div className="flex items-center gap-1.5 text-muted-foreground font-bold uppercase tracking-tighter">
                       <Clock className="w-3.5 h-3.5" />
                       {new Date(r.created_at).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                    </div>
                    <div className="flex gap-2">
                       {r.status === 'pending' && (
                         <button 
                           onClick={() => updateStatus(r.id, 'investigating')}
                           className="text-primary font-black uppercase tracking-widest flex items-center gap-1 hover:scale-105 transition-transform"
                         >
                           Deploy <ChevronRight className="w-3 h-3" />
                         </button>
                       )}
                    </div>
                  </div>
                </div>
              ))}
              {reports.length === 0 && (
                <div className="py-12 text-center">
                  <p className="text-[10px] font-black uppercase tracking-widest text-muted-foreground">Tactical grid silent. No pending missions.</p>
                </div>
              )}
            </div>
  
            <Link href="/admin/reports" className="block w-full text-center py-4 glass-dark rounded-[2rem] border border-white/5 text-[10px] font-black uppercase tracking-widest text-muted-foreground hover:bg-white/5 transition-colors">
              Full Intelligence Database
            </Link>
          </section>
        </div>
      </div>
    )
  }
