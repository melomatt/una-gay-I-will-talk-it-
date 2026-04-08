"use client"

import React, { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { 
  ShieldAlert, Shrink, Expand, MapPin, 
  Waves, Trees, Shovel, Info 
} from 'lucide-react'
import { cn } from '@/lib/utils'

const HOTSPOTS = [
  { id: 1, x: '45%', y: '60%', type: 'river', label: 'St. Paul River', status: 'critical' },
  { id: 2, x: '65%', y: '40%', type: 'forest', label: 'Sapo National Park', status: 'monitoring' },
  { id: 3, x: '30%', y: '30%', type: 'alluvial', label: 'Grand Cape Mount', status: 'active' },
]

export default function InteractiveMapHero() {
  const [activeHotspot, setActiveHotspot] = useState<number | null>(null)

  return (
    <section className="relative w-full h-[60vh] min-h-[450px] bg-[#0c0d14] overflow-hidden rounded-b-[3.5rem] border-b border-white/5">
      {/* Abstract Grid Background */}
      <div className="absolute inset-0 opacity-[0.03] pointer-events-none" 
           style={{ backgroundImage: 'radial-gradient(circle, #d4af37 1px, transparent 1px)', backgroundSize: '30px 30px' }} />

      {/* SVG Map of Liberia (Stylized) */}
      <div className="absolute inset-0 flex items-center justify-center p-12">
        <motion.svg 
          viewBox="0 0 500 500" 
          className="w-full h-full max-w-[500px] text-primary/10 fill-current drop-shadow-[0_0_50px_rgba(212,175,55,0.05)]"
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1.5, ease: "easeOut" }}
        >
          {/* Main Liberia Path (Simplified Aesthetic) */}
          <path d="M120,80 L400,100 L450,250 L420,400 L250,450 L100,420 L50,300 L80,150 Z" />
          
          {/* Decorative Internal Lines */}
          <path d="M150,120 Q250,150 350,130" stroke="currentColor" strokeWidth="0.5" fill="none" opacity="0.2" />
          <path d="M100,250 Q250,280 400,240" stroke="currentColor" strokeWidth="0.5" fill="none" opacity="0.2" />
        </motion.svg>
      </div>

      {/* Pulsing Hotspots */}
      <div className="absolute inset-0 pointer-events-none">
        {HOTSPOTS.map((spot) => (
          <div 
            key={spot.id} 
            className="absolute pointer-events-auto cursor-pointer group"
            style={{ left: spot.x, top: spot.y }}
            onMouseEnter={() => setActiveHotspot(spot.id)}
            onMouseLeave={() => setActiveHotspot(null)}
          >
            {/* Pulse Circles */}
            <div className="relative flex items-center justify-center">
              <div className="absolute w-4 h-4 bg-primary rounded-full animate-ping opacity-40" />
              <div className="absolute w-8 h-8 bg-primary rounded-full animate-ping opacity-20" style={{ animationDelay: '0.5s' }} />
              <div className={cn(
                "relative w-2.5 h-2.5 rounded-full border-2 border-white transition-all duration-500",
                spot.status === 'critical' ? "bg-red-500" : "bg-primary"
              )} />
            </div>

            {/* Hover Tooltip (Apple Style) */}
            <AnimatePresence>
              {activeHotspot === spot.id && (
                <motion.div
                  initial={{ opacity: 0, y: 10, scale: 0.95 }}
                  animate={{ opacity: 1, y: -45, scale: 1 }}
                  exit={{ opacity: 0, y: 10, scale: 0.95 }}
                  className="absolute left-1/2 -translate-x-1/2 whitespace-nowrap z-50"
                >
                  <div className="glass-dark px-4 py-2 rounded-2xl border border-white/10 shadow-2xl flex items-center gap-3">
                    <div className={cn("p-1.5 rounded-lg", spot.status === 'critical' ? "bg-red-500/20" : "bg-primary/20")}>
                      {spot.type === 'river' ? <Waves className="w-3 h-3 text-primary" /> : <Trees className="w-3 h-3 text-primary" />}
                    </div>
                    <div className="text-left">
                      <p className="text-[10px] font-black uppercase text-foreground leading-none mb-0.5">{spot.label}</p>
                      <p className="text-[8px] font-bold text-muted-foreground uppercase tracking-widest">{spot.status} ACTIVITY</p>
                    </div>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        ))}
      </div>

      {/* Floating Action Bar (Galamsey Inspired) */}
      <div className="absolute bottom-10 inset-x-6 z-50">
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5 }}
          className="max-w-md mx-auto glass shadow-2xl rounded-[2.5rem] border border-white/10 p-2 flex items-center gap-1"
        >
          <div className="px-6 py-4 flex-1">
            <h4 className="text-[10px] font-black uppercase tracking-[0.2em] text-primary mb-1">Our Rivers. Our Land.</h4>
            <div className="flex items-center gap-1.5">
              <div className="w-1.5 h-1.5 rounded-full bg-green-500" />
              <span className="text-[8px] font-bold text-muted-foreground uppercase">Real-time Grid Monitoring Active</span>
            </div>
          </div>
          <button className="h-14 px-8 bg-primary text-primary-foreground rounded-full font-black text-[10px] uppercase tracking-widest hover:scale-105 active:scale-95 transition-all shadow-lg shadow-primary/20">
            Report Now
          </button>
        </motion.div>
      </div>

      {/* Overlay Text (Apple Aesthetic) */}
      <div className="absolute top-1/4 left-8 max-w-[200px] pointer-events-none">
        <motion.div
           initial={{ opacity: 0, x: -20 }}
           animate={{ opacity: 1, x: 0 }}
           transition={{ delay: 0.8 }}
        >
          <div className="flex flex-col -space-y-2 mb-4">
            <span className="text-4xl font-black text-white leading-[0.9] tracking-tighter italic">Unā</span>
            <span className="text-5xl font-black text-primary leading-[0.9] tracking-tighter italic ml-4">Gāy</span>
          </div>
          <p className="text-[10px] font-black text-primary/80 leading-relaxed uppercase tracking-[0.2em]">
            I Will Talk It
          </p>
          <div className="w-8 h-1 bg-primary mt-4 rounded-full" />
        </motion.div>
      </div>
    </section>
  )
}
