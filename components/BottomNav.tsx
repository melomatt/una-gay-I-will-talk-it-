"use client"

import React from 'react'
import { Home, AlertTriangle, MessageSquare, PlusCircle, Shield } from 'lucide-react'
import { cn } from '@/lib/utils'
import Link from 'next/link'
import { usePathname } from 'next/navigation'

interface NavItemProps {
  icon: React.ReactNode
  label: string
  active?: boolean
  onClick?: () => void
  isPrimary?: boolean
}

function NavItem({ icon, label, active, onClick, isPrimary }: NavItemProps) {
  return (
    <div
      onClick={onClick}
      className={cn(
        "flex flex-col items-center justify-center space-y-1 py-1 transition-all cursor-pointer",
        active ? "text-primary scale-105" : "text-muted-foreground hover:text-foreground",
        isPrimary && "bg-primary rounded-full p-3 shadow-lg shadow-primary/20 hover:scale-110 active:scale-95 translate-y-[-10px] border-4 border-background"
      )}
    >
      <div className={cn("transition-transform", active && "scale-110")}>
        {React.cloneElement(icon as React.ReactElement<any>, { 
          className: cn("w-5 h-5", isPrimary && "w-6 h-6 text-primary-foreground") 
        })}
      </div>
      {!isPrimary && <span className="text-[10px] font-medium">{label}</span>}
    </div>
  )
}

export default function BottomNav() {
  const pathname = usePathname()

  return (
    <nav className="fixed bottom-0 inset-x-0 z-50 glass-dark py-3 px-8 flex items-center justify-between border-t border-white/5 pb-8">
      <Link href="/">
        <NavItem icon={<Home />} label="Home" active={pathname === "/"} />
      </Link>
      
      <Link href="/alerts">
        <NavItem icon={<AlertTriangle />} label="Alerts" active={pathname === "/alerts"} />
      </Link>
      
      <div className="flex flex-col items-center">
        <Link href="/report">
          <NavItem 
            icon={<PlusCircle />} 
            label="Report" 
            isPrimary 
          />
        </Link>
        <span className="text-[10px] font-bold text-primary mt-[-5px]">REPORT</span>
      </div>
      
      <NavItem icon={<MessageSquare />} label="Tips" />
      <NavItem icon={<Shield className="w-5 h-5" />} label="Security" />
    </nav>
  )
}
