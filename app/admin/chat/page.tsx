"use client"

import React, { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { 
  Send, ShieldCheck, MapPin, 
  MessageSquare, User, Clock,
  ArrowLeft, MoreVertical, Paperclip,
  CheckCheck, Info, ShieldAlert
} from 'lucide-react'
import { cn } from '@/lib/utils'
import Link from 'next/link'

const MOCK_MESSAGES = [
  { id: 1, sender: 'admin', text: 'Thank you for your report. MME Task Force is analyzing the evidence.', time: '10:00 AM', status: 'read' },
  { id: 2, sender: 'reporter', text: 'I saw them moving equipment towards the southern river bank this morning.', time: '10:05 AM', status: 'received' },
  { id: 3, sender: 'admin', text: 'Copy that. Please stay at a safe distance. We are dispatching an inspector to your location.', time: '10:10 AM', status: 'sent' },
]

export default function AdminChatPage() {
  const [messages, setMessages] = useState(MOCK_MESSAGES)
  const [inputValue, setInputValue] = useState('')

  const handleSend = (e: React.FormEvent) => {
    e.preventDefault()
    if (!inputValue.trim()) return
    
    const newMessage = {
      id: messages.length + 1,
      sender: 'admin' as const,
      text: inputValue,
      time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      status: 'sent' as const
    }
    
    setMessages([...messages, newMessage])
    setInputValue('')
  }

  return (
    <div className="flex flex-col h-[calc(100vh-160px)] lg:h-[calc(100vh-120px)] bg-[#08090d] rounded-t-[3.5rem] border-x border-t border-white/5 overflow-hidden">
      {/* Chat Header */}
      <header className="p-6 lg:p-8 border-b border-white/5 bg-[#0f111a] flex items-center justify-between z-10">
        <div className="flex items-center gap-5">
           <Link href="/admin/reports" className="lg:hidden p-2 bg-white/5 rounded-xl">
              <ArrowLeft className="w-5 h-5" />
           </Link>
           <div className="flex items-center gap-4">
              <div className="w-12 h-12 bg-primary/20 rounded-2xl flex items-center justify-center border border-primary/20 relative">
                 <ShieldCheck className="w-6 h-6 text-primary" />
                 <div className="absolute -top-1 -right-1 w-3 h-3 bg-green-500 rounded-full border-2 border-[#0f111a]" />
              </div>
              <div>
                 <h3 className="font-bold text-white text-sm tracking-tight uppercase">Case LR-128X</h3>
                 <div className="flex items-center gap-2 mt-0.5">
                    <span className="text-[9px] font-black uppercase tracking-widest text-primary">Anonymous Reporter</span>
                    <span className="text-[7px] bg-secondary px-1.5 py-0.5 rounded-full text-muted-foreground font-bold italic uppercase tracking-tighter">Encrypted Port</span>
                 </div>
              </div>
           </div>
        </div>

        <div className="flex items-center gap-2">
           <button className="hidden sm:flex items-center gap-2 px-4 py-2 bg-white/5 border border-white/10 rounded-full text-[9px] font-black uppercase tracking-widest text-muted-foreground hover:bg-white/10 transition-all">
              <Info className="w-3.5 h-3.5" /> Case Intel
           </button>
           <button className="p-3 hover:bg-white/5 rounded-2xl transition-colors">
              <MoreVertical className="w-5 h-5 text-muted-foreground" />
           </button>
        </div>
      </header>

      {/* Messages Area */}
      <main className="flex-1 overflow-y-auto p-6 lg:p-10 space-y-8 custom-scrollbar">
         <div className="flex justify-center mb-8">
            <div className="glass-dark px-4 py-2 rounded-full border border-white/5 flex items-center gap-2 opacity-50">
               <ShieldAlert className="w-3 h-3 text-primary" />
               <span className="text-[8px] font-black uppercase tracking-widest">End-to-End Secure Channel Established</span>
            </div>
         </div>

         {messages.map((msg, idx) => (
            <motion.div
              key={msg.id}
              initial={{ opacity: 0, y: 10, scale: 0.95 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              transition={{ delay: idx * 0.05 }}
              className={cn(
                "flex w-full mb-4",
                msg.sender === 'admin' ? "justify-end" : "justify-start"
              )}
            >
               <div className={cn(
                 "max-w-[80%] flex flex-col gap-1",
                 msg.sender === 'admin' ? "items-end" : "items-start"
               )}>
                  <div className={cn(
                    "p-4 rounded-[2rem] text-sm leading-relaxed tracking-tight",
                    msg.sender === 'admin' 
                      ? "bg-primary text-primary-foreground font-medium rounded-tr-none shadow-lg shadow-primary/10" 
                      : "bg-[#161821] text-white rounded-tl-none border border-white/5"
                  )}>
                     {msg.text}
                  </div>
                  <div className="flex items-center gap-2 px-2">
                     <span className="text-[8px] font-black uppercase tracking-widest text-muted-foreground opacity-50">{msg.time}</span>
                     {msg.sender === 'admin' && (
                        <CheckCheck className={cn("w-3 h-3 text-muted-foreground opacity-30", msg.status === 'read' && "text-primary opacity-100")} />
                     )}
                  </div>
               </div>
            </motion.div>
         ))}
      </main>

      {/* Message Input */}
      <footer className="p-6 lg:p-8 bg-[#0f111a] border-t border-white/5">
         <form 
           onSubmit={handleSend}
           className="relative flex items-center gap-3"
         >
            <div className="relative flex-1 group">
               <div className="absolute left-4 top-1/2 -translate-y-1/2 flex items-center gap-2">
                  <button type="button" className="p-2 hover:bg-white/5 rounded-xl transition-colors">
                     <Paperclip className="w-5 h-5 text-muted-foreground" />
                  </button>
               </div>
               <input 
                 type="text"
                 value={inputValue}
                 onChange={(e) => setInputValue(e.target.value)}
                 placeholder="Type formal investigative response..."
                 className="w-full h-14 pl-16 pr-20 bg-white/5 border border-white/10 rounded-2xl text-sm focus:outline-none focus:ring-2 focus:ring-primary/20 transition-all font-medium placeholder:text-muted-foreground/30"
               />
               <div className="absolute right-2 top-1/2 -translate-y-1/2 flex items-center gap-1 bg-white/5 rounded-xl px-3 py-2 border border-white/5 pointer-events-none">
                  <span className="text-[7px] font-black text-primary uppercase italic tracking-widest">AUTO_LOG</span>
               </div>
            </div>
            
            <button 
              type="submit"
              disabled={!inputValue.trim()}
              className="h-14 w-14 bg-primary text-primary-foreground rounded-2xl flex items-center justify-center shadow-lg shadow-primary/20 hover:scale-105 active:scale-95 transition-all disabled:opacity-50 disabled:grayscale"
            >
               <Send className="w-5 h-5" />
            </button>
         </form>
         <div className="mt-4 flex justify-center">
            <p className="text-[8px] font-black uppercase tracking-[0.3em] text-muted-foreground/30">Legislative Encryption: 256-BIT_PORTAL_V1</p>
         </div>
      </footer>
    </div>
  )
}
