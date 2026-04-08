"use client"

import React, { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { 
  Users, UserCheck, UserX, 
  ShieldCheck, MapPin, Building,
  Mail, Phone, Clock, Search,
  CheckCircle2, XCircle, Info,
  ExternalLink, FileText
} from 'lucide-react'
import { cn } from '@/lib/utils'

const MOCK_PENDING_USERS = [
  { 
    id: 'usr_1', 
    name: 'Samuel Kollie', 
    email: 'kollie@epa.gov.lr', 
    affiliation: 'government', 
    district: 'Lofa County',
    workId: 'EPA-LR-2024-88',
    status: 'pending'
  },
  { 
    id: 'usr_2', 
    name: 'Princess Cooper', 
    email: 'p.cooper@forestwatch.org', 
    affiliation: 'ngo', 
    district: 'Nimba County',
    workId: 'FW-9922',
    status: 'pending'
  }
]

export default function UserVerificationPage() {
  const [users, setUsers] = useState(MOCK_PENDING_USERS)
  const [selectedUser, setSelectedUser] = useState<typeof MOCK_PENDING_USERS[0] | null>(null)

  const handleApprove = (id: string) => {
    setUsers(users.map(u => u.id === id ? { ...u, status: 'approved' } : u))
    setSelectedUser(null)
  }

  const handleReject = (id: string) => {
     setUsers(users.filter(u => u.id !== id))
     setSelectedUser(null)
  }

  return (
    <div className="space-y-8 min-h-screen pb-20">
      {/* Header */}
      <section className="flex justify-between items-end px-2">
        <div>
          <h2 className="text-[10px] font-black uppercase tracking-[0.2em] text-primary mb-1">Personnel Management</h2>
          <h1 className="text-3xl font-black text-white tracking-tight italic decoration-primary decoration-2 underline underline-offset-8">Verification Portal</h1>
        </div>
      </section>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-10">
        {/* User List */}
        <section className="space-y-6">
          <div className="flex justify-between items-center px-4">
             <h3 className="text-[10px] font-black uppercase tracking-[0.2em] text-primary">Pending Clearance</h3>
             <span className="text-[8px] bg-primary/20 text-primary px-3 py-1 rounded-full font-black uppercase tracking-widest">{users.filter(u => u.status === 'pending').length} Action Required</span>
          </div>

          <div className="space-y-4">
             {users.filter(u => u.status === 'pending').map((user, idx) => (
                <motion.div
                  key={user.id}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: idx * 0.1 }}
                  onClick={() => setSelectedUser(user)}
                  className={cn(
                    "glass-dark p-6 rounded-[2.5rem] border transition-all cursor-pointer group flex items-center justify-between",
                    selectedUser?.id === user.id ? "border-primary bg-primary/5 shadow-lg shadow-primary/10" : "border-white/5 hover:bg-white/5"
                  )}
                >
                  <div className="flex items-center gap-5">
                     <div className="w-12 h-12 bg-secondary rounded-2xl flex items-center justify-center border border-white/5 group-hover:scale-105 transition-transform">
                        <Users className="w-6 h-6 text-primary" />
                     </div>
                     <div>
                        <h4 className="font-bold text-sm text-white group-hover:text-primary transition-colors">{user.name}</h4>
                        <p className="text-[10px] font-bold text-muted-foreground uppercase tracking-widest mt-1">{user.affiliation} • {user.district}</p>
                     </div>
                  </div>
                  <div className="p-2 bg-white/5 rounded-xl group-hover:translate-x-1 transition-transform">
                     <FileText className="w-5 h-5 text-muted-foreground" />
                  </div>
                </motion.div>
             ))}
          </div>
        </section>

        {/* Verification Detail Pane */}
        <section className="space-y-6">
           <div className="flex justify-between items-center px-4">
             <h3 className="text-[10px] font-black uppercase tracking-[0.2em] text-primary">Credential Analysis</h3>
             <Info className="w-4 h-4 text-muted-foreground" />
           </div>

           <AnimatePresence mode="wait">
             {selectedUser ? (
                <motion.div 
                  key={selectedUser.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -20 }}
                  className="glass p-8 rounded-[3.5rem] border border-white/10 relative overflow-hidden"
                >
                  <div className="absolute top-0 right-0 p-8 opacity-5">
                    <ShieldCheck className="w-40 h-40" />
                  </div>

                  <div className="relative z-10 space-y-8">
                     <div className="flex flex-col items-center text-center space-y-4">
                        <div className="w-20 h-20 bg-primary/20 rounded-[2.5rem] flex items-center justify-center border border-primary/20">
                          <Users className="w-10 h-10 text-primary" />
                        </div>
                        <div>
                          <h4 className="text-2xl font-black text-white italic tracking-tight">{selectedUser.name}</h4>
                          <p className="text-[10px] font-black text-primary uppercase tracking-[0.2em] mt-1 italic">{selectedUser.affiliation} PORTAL ACCESS REQUEST</p>
                        </div>
                     </div>

                     <div className="grid grid-cols-2 gap-4">
                        <div className="glass-dark p-4 rounded-3xl border border-white/5">
                           <span className="text-[8px] font-black text-muted-foreground uppercase tracking-widest block mb-1">Official Work ID</span>
                           <span className="text-sm font-bold text-white tracking-widest">{selectedUser.workId}</span>
                        </div>
                        <div className="glass-dark p-4 rounded-3xl border border-white/5">
                           <span className="text-[8px] font-black text-muted-foreground uppercase tracking-widest block mb-1">Assigned Region</span>
                           <span className="text-sm font-bold text-white">{selectedUser.district}</span>
                        </div>
                     </div>

                     <div className="bg-white/5 p-6 rounded-[2.5rem] border border-white/5">
                        <div className="flex items-center gap-3 mb-4">
                           <Building className="w-5 h-5 text-primary" />
                           <h5 className="text-[10px] font-black uppercase tracking-widest text-white">Institutional Validation</h5>
                        </div>
                        <p className="text-[10px] text-muted-foreground leading-relaxed italic">
                           This identity must be validated against the 2024 Civil Service registry. Granting access provides investigative privileges and data visibility.
                        </p>
                     </div>

                     <div className="flex gap-4 pt-4">
                        <button 
                          onClick={() => handleReject(selectedUser.id)}
                          className="flex-1 h-14 bg-red-500/10 border border-red-500/20 text-red-500 font-black text-[10px] uppercase tracking-widest rounded-full hover:bg-red-500 hover:text-white transition-all flex items-center justify-center gap-2 group"
                        >
                          <UserX className="w-4 h-4 group-hover:rotate-12 transition-transform" /> Decline
                        </button>
                        <button 
                          onClick={() => handleApprove(selectedUser.id)}
                          className="flex-1 h-14 bg-primary text-primary-foreground font-black text-[10px] uppercase tracking-widest rounded-full shadow-lg shadow-primary/20 hover:scale-105 active:scale-95 transition-all flex items-center justify-center gap-2 group"
                        >
                          <UserCheck className="w-4 h-4 group-hover:-rotate-12 transition-transform" /> Grant Access
                        </button>
                     </div>
                  </div>
                </motion.div>
             ) : (
                <div className="glass-dark h-[500px] rounded-[3.5rem] border border-white/5 flex flex-col items-center justify-center p-12 text-center opacity-50">
                   <div className="w-16 h-16 bg-white/5 rounded-full flex items-center justify-center mb-6">
                      <Search className="w-8 h-8 text-muted-foreground/30" />
                   </div>
                   <h4 className="text-[10px] font-black uppercase tracking-[0.2em] text-muted-foreground">Selection Required</h4>
                   <p className="text-[9px] font-bold text-muted-foreground/40 mt-2">Select a pending clearance profile to perform investigative analysis.</p>
                </div>
             )}
           </AnimatePresence>
        </section>
      </div>
    </div>
  )
}
