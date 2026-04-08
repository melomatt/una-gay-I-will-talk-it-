"use client"

import React, { useEffect, useState } from 'react'
import { motion } from 'framer-motion'
import { MapPin, Clock, Shield, AlertCircle, Loader2 } from 'lucide-react'
import { getPendingReports, MiningReport } from '@/lib/db'
import { cn } from '@/lib/utils'

export default function AlertsPage() {
  const [reports, setReports] = useState<MiningReport[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const fetchReports = async () => {
      const data = await getPendingReports()
      setReports(data)
      setLoading(false)
    }
    fetchReports()
  }, [])

  return (
    <div className="px-6 pt-8 pb-24">
      <header className="mb-8">
        <h2 className="text-3xl font-bold tracking-tight mb-2">My Reports</h2>
        <p className="text-sm text-muted-foreground italic">Your local history, stored securely and anonymously.</p>
      </header>

      {loading ? (
        <div className="flex flex-col items-center justify-center py-20">
          <Loader2 className="w-8 h-8 text-primary animate-spin mb-4" />
          <span className="text-muted-foreground text-sm">Accessing secure database...</span>
        </div>
      ) : reports.length === 0 ? (
        <div className="glass-dark p-10 rounded-[2.5rem] border-white/5 text-center bg-secondary/10">
          <div className="w-16 h-16 bg-white/5 rounded-full flex items-center justify-center mx-auto mb-6">
            <Shield className="w-8 h-8 text-muted-foreground/30" />
          </div>
          <h3 className="font-bold mb-2">No Reports Yet</h3>
          <p className="text-xs text-muted-foreground leading-relaxed max-w-[200px] mx-auto">
            You haven't filed any reports. Your history will appear here.
          </p>
        </div>
      ) : (
        <div className="space-y-4">
          {reports.map((report, idx) => (
            <motion.div
              key={report._id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: idx * 0.1 }}
              className="glass p-5 rounded-3xl border-white/10 bg-secondary/20 relative overflow-hidden"
            >
              <div className="flex justify-between items-start mb-4">
                <div className="flex items-center gap-2">
                  <div className="w-8 h-8 bg-primary/20 rounded-xl flex items-center justify-center">
                    <AlertCircle className="w-4 h-4 text-primary" />
                  </div>
                  <div>
                    <h4 className="font-bold text-sm uppercase tracking-wide">{report.category}</h4>
                    <div className="flex gap-2 items-center">
                      <span className="text-[10px] text-primary/80 font-bold uppercase tracking-widest">{report.threatType} Threat</span>
                      {report.impactLevel && (
                        <span className="text-[8px] bg-primary text-primary-foreground px-1.5 py-0.5 rounded-full font-black uppercase tracking-tighter">
                          {report.impactLevel} Impact
                        </span>
                      )}
                    </div>
                  </div>
                </div>
                <div className={cn(
                  "px-3 py-1 rounded-full text-[9px] font-bold uppercase tracking-wider",
                  report.status === 'pending' ? "bg-orange-500/10 text-orange-400" : "bg-green-500/10 text-green-400"
                )}>
                  {report.status}
                </div>
              </div>

              <p className="text-xs text-muted-foreground mb-4 line-clamp-2">
                {report.description || "No description provided."}
              </p>

              <div className="flex justify-between items-center text-[10px] border-t border-white/5 pt-4">
                <div className="flex items-center gap-1.5 text-muted-foreground">
                  <Clock className="w-3 h-3" />
                  <span>{new Date(report.timestamp).toLocaleDateString()}</span>
                </div>
                <div className="flex items-center gap-1.5 text-muted-foreground">
                  <MapPin className="w-3 h-3" />
                  <span>GPS Logged</span>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      )}

      {/* Safety Reminder */}
      <div className="mt-12 p-5 bg-primary/5 rounded-3xl border border-primary/20">
        <h5 className="font-bold text-xs text-primary mb-2">Safety Note</h5>
        <p className="text-[10px] text-muted-foreground leading-relaxed">
          This history is stored only on this device. If you delete the app or clear browser cache, these records will be lost for your safety.
        </p>
      </div>
    </div>
  )
}
