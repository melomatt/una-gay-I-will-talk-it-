"use client"

import React, { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { 
  ShieldAlert, Search, Filter, 
  MapPin, Clock, Camera,
  ChevronRight, ArrowUpRight,
  MoreVertical, CheckCircle2,
  XCircle, Loader2, MessageSquare
} from 'lucide-react'
import { cn } from '@/lib/utils'
import { getPendingReports, MiningReport } from '@/lib/db'

export default function AdminReportsPage() {
  const [reports, setReports] = useState<MiningReport[]>([])
  const [loading, setLoading] = useState(true)
  const [filter, setFilter] = useState<'all' | 'pending' | 'resolved'>('all')

  useEffect(() => {
    const fetchReports = async () => {
      const data = await getPendingReports()
      setReports(data)
      setLoading(false)
    }
    fetchReports()
  }, [])

  return (
    <div className="space-y-8">
      {/* Header & Controls */}
      <section className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-6 px-2">
        <div>
          <h2 className="text-[10px] font-black uppercase tracking-[0.2em] text-primary mb-1">Investigations</h2>
          <h1 className="text-3xl font-black text-white tracking-tight">Report Registry</h1>
        </div>

        <div className="flex items-center gap-3 w-full sm:w-auto">
          <div className="relative flex-1 sm:w-64 group">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground group-focus-within:text-primary transition-colors" />
            <input 
              type="text"
              placeholder="Search Case ID..."
              className="w-full h-12 pl-12 pr-4 bg-white/5 border border-white/10 rounded-2xl text-xs focus:outline-none focus:ring-2 focus:ring-primary/20"
            />
          </div>
          <button className="p-3 bg-white/5 border border-white/10 rounded-2xl hover:bg-white/10 transition-colors">
            <Filter className="w-5 h-5 text-muted-foreground" />
          </button>
        </div>
      </section>

      {/* Filter Tabs */}
      <section className="flex gap-2">
        {['all', 'pending', 'resolved'].map((t) => (
          <button
            key={t}
            onClick={() => setFilter(t as any)}
            className={cn(
              "px-6 py-2.5 rounded-full text-[10px] font-black uppercase tracking-widest transition-all",
              filter === t ? "bg-primary text-primary-foreground shadow-lg shadow-primary/20" : "bg-white/5 text-muted-foreground hover:bg-white/10"
            )}
          >
            {t}
          </button>
        ))}
      </section>

      {/* Reports Grid/List */}
      <section className="grid grid-cols-1 gap-4">
        {loading ? (
          <div className="flex flex-col items-center justify-center py-32 opacity-50">
            <Loader2 className="w-8 h-8 text-primary animate-spin mb-4" />
            <span className="text-[10px] font-black uppercase tracking-widest">Accessing PouchDB Grid...</span>
          </div>
        ) : reports.length === 0 ? (
          <div className="glass-dark p-20 rounded-[3.5rem] border border-white/5 text-center flex flex-col items-center">
             <div className="w-16 h-16 bg-white/5 rounded-full flex items-center justify-center mb-6">
                <CheckCircle2 className="w-8 h-8 text-muted-foreground/30" />
             </div>
             <p className="text-[10px] font-black uppercase tracking-[0.2em] text-muted-foreground">No active cases to investigate</p>
          </div>
        ) : (
          <div className="space-y-4">
            {reports.map((report, idx) => (
              <motion.div
                key={report._id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: idx * 0.05 }}
                className="glass-dark p-6 rounded-[2.5rem] border border-white/5 hover:border-primary/20 transition-all flex flex-col sm:flex-row sm:items-center justify-between gap-6 group cursor-pointer"
              >
                <div className="flex items-center gap-5">
                   <div className="w-14 h-14 bg-primary/20 rounded-2xl flex items-center justify-center border border-primary/20 group-hover:scale-105 transition-transform">
                      <ShieldAlert className="w-7 h-7 text-primary" />
                   </div>
                   <div>
                      <div className="flex items-center gap-3 mb-1">
                        <h3 className="font-bold text-white text-lg tracking-tight uppercase">{report.category}</h3>
                        <span className={cn(
                          "px-2.5 py-1 rounded-full text-[8px] font-black uppercase tracking-widest",
                          report.status === 'pending' ? "bg-orange-400/10 text-orange-400" : "bg-green-500/10 text-green-500"
                        )}>
                          {report.status}
                        </span>
                      </div>
                      <div className="flex items-center gap-4 text-[10px] font-bold text-muted-foreground uppercase tracking-widest">
                         <span className="flex items-center gap-1.5"><MapPin className="w-3.5 h-3.5" /> GPS Logged</span>
                         <span className="flex items-center gap-1.5"><Clock className="w-3.5 h-3.5" /> {new Date(report.timestamp).toLocaleDateString()}</span>
                         {report.threatType && <span className="flex items-center gap-1.5 text-primary"><ShieldAlert className="w-3.5 h-3.5" /> {report.threatType}</span>}
                      </div>
                   </div>
                </div>

                <div className="flex items-center gap-3 self-end sm:self-center">
                   <div className="p-3 bg-white/5 rounded-2xl border border-white/10 text-primary hover:bg-primary hover:text-white transition-all">
                      <MessageSquare className="w-5 h-5" />
                   </div>
                   <div className="p-3 bg-white/5 rounded-2xl border border-white/10 hover:bg-white/10 transition-colors">
                      <ChevronRight className="w-5 h-5 text-muted-foreground" />
                   </div>
                </div>
              </motion.div>
            ))}
          </div>
        )}
      </section>
    </div>
  )
}
