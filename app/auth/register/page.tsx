"use client"

import React, { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { 
  User, Mail, Phone, MapPin, Building, 
  ShieldCheck, ArrowRight, ArrowLeft, Loader2,
  Users, Building2, Briefcase, Microscope, CheckCircle2,
  ShieldAlert
} from 'lucide-react'
import { useRouter } from 'next/navigation'
import Link from 'next/link'
import { cn } from '@/lib/utils'
import { requestMagicLink, verifyOtp, registerUserMetadata, Affiliation } from '@/lib/auth'

const AFFILIATIONS: { id: Affiliation; label: string; icon: any }[] = [
  { id: 'citizen', label: 'Citizen / Community Member', icon: Users },
  { id: 'ngo', label: 'NGO / Environmental Org', icon: ShieldCheck },
  { id: 'cso', label: 'CSO / Civil Society Org', icon: Building2 },
  { id: 'government', label: 'Government / Regulator', icon: Building },
  { id: 'journalist', label: 'Journalist / Researcher', icon: Microscope },
]

export default function RegisterPage() {
  const [step, setStep] = useState(1)
  const [isLoading, setIsLoading] = useState(false)
  const [error, setError] = useState('')
  const [otp, setOtp] = useState(['', '', '', '', '', '', '', ''])
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    affiliation: '' as Affiliation,
    district: '',
    accessCode: '',
    consent: false
  })
  const router = useRouter()

  const handleNext = () => setStep(s => s + 1)
  const handleBack = () => setStep(s => s - 1)

  const handleSubmit = async () => {
    setIsLoading(true)
    setError('')
    try {
      await requestMagicLink(formData.email, true)
      setStep(5) // Move to OTP verification
    } catch (err: any) {
      setError(err.message || 'Verification failure. Please check your credentials.')
    } finally {
      setIsLoading(false)
    }
  }

  const handleVerify = async () => {
    if (otp.some(v => !v)) return
    setIsLoading(true)
    setError('')
    try {
      await verifyOtp(formData.email, otp.join(''))
      await registerUserMetadata({ ...formData, workId: formData.accessCode })
      setStep(6) // Success final step
      setTimeout(() => router.push('/'), 2500)
    } catch (err: any) {
      setError(err.message || 'Verification failure. Please check your credentials.')
      window.scrollTo({ top: 0, behavior: 'smooth' })
    } finally {
      setIsLoading(false)
    }
  }

  const handleOtpChange = (index: number, value: string) => {
    if (value.length > 1) return
    const newOtp = [...otp]
    newOtp[index] = value
    setOtp(newOtp)
    
    // Auto-focus next input
    if (value && index < 7) {
      const nextInput = document.getElementById(`otp-${index + 1}`)
      nextInput?.focus()
    }
  }

  return (
    <div className="space-y-8">
      {/* Error Display */}
      <AnimatePresence>
        {error && (
          <motion.div 
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="p-4 bg-red-500/10 border border-red-500/20 rounded-2xl flex items-center gap-3 mb-4"
          >
            <ShieldAlert className="w-5 h-5 text-red-500" />
            <p className="text-[10px] font-bold text-red-500 uppercase tracking-widest">
              {error}
            </p>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Step Indicator */}
      {step < 5 && (
        <div className="flex justify-between items-center mb-8 px-2">
          {[1, 2, 3, 4].map(i => (
            <div key={i} className="flex items-center">
              <div className={cn(
                "w-7 h-7 rounded-full flex items-center justify-center text-[10px] font-black transition-all border",
                step === i ? "bg-primary border-primary text-primary-foreground shadow-lg shadow-primary/20 scale-110" : 
                step > i ? "bg-green-500/20 border-green-500/30 text-green-500" : "bg-white/5 border-white/10 text-muted-foreground"
              )}>
                {step > i ? <CheckCircle2 className="w-4 h-4" /> : i}
              </div>
              {i < 4 && <div className={cn("w-12 h-[1px] mx-1", step > i ? "bg-green-500/30" : "bg-white/5")} />}
            </div>
          ))}
        </div>
      )}

      <AnimatePresence mode="wait">
        {/* Step 1: Basic Identity */}
        {step === 1 && (
          <motion.div 
            key="step1"
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
            className="space-y-6"
          >
            <div className="text-center space-y-2">
              <h2 className="text-2xl font-black text-white">Create Account</h2>
              <p className="text-xs text-muted-foreground font-medium uppercase tracking-widest">Personal Identification</p>
            </div>

            <div className="space-y-4">
              <div className="space-y-2">
                <label className="text-[10px] font-black uppercase tracking-[0.2em] text-primary ml-1">Full Name</label>
                <div className="relative group">
                  <User className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground group-focus-within:text-primary transition-colors" />
                  <input 
                    type="text"
                    required
                    value={formData.name}
                    onChange={e => setFormData({...formData, name: e.target.value})}
                    placeholder="Enter your full name"
                    className="w-full h-14 pl-12 pr-4 bg-white/5 border border-white/10 rounded-2xl text-sm focus:outline-none focus:ring-2 focus:ring-primary/20"
                  />
                </div>
              </div>

              <div className="space-y-2">
                <label className="text-[10px] font-black uppercase tracking-[0.2em] text-primary ml-1">Email Address</label>
                <div className="relative group">
                  <Mail className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground group-focus-within:text-primary transition-colors" />
                  <input 
                    type="email"
                    required
                    value={formData.email}
                    onChange={e => setFormData({...formData, email: e.target.value})}
                    placeholder="example@mme.gov.lr"
                    className="w-full h-14 pl-12 pr-4 bg-white/5 border border-white/10 rounded-2xl text-sm focus:outline-none focus:ring-2 focus:ring-primary/20"
                  />
                </div>
              </div>
            </div>

            <button 
              onClick={handleNext}
              disabled={!formData.name || !formData.email}
              className="w-full h-14 bg-primary text-primary-foreground rounded-full font-black text-xs uppercase tracking-widest transition-all disabled:opacity-50 flex items-center justify-center gap-2"
            >
              Continue <ArrowRight className="w-4 h-4" />
            </button>
          </motion.div>
        )}

        {/* Step 2: Affiliation Selection */}
        {step === 2 && (
          <motion.div 
            key="step2"
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
            className="space-y-6"
          >
            <div className="text-center space-y-2">
              <h2 className="text-2xl font-black text-white">Your Affiliation</h2>
              <p className="text-xs text-muted-foreground font-medium uppercase tracking-widest">Select your primary role</p>
            </div>

            <div className="grid grid-cols-1 gap-3">
              {AFFILIATIONS.map(aff => {
                const Icon = aff.icon
                return (
                  <button
                    key={aff.id}
                    onClick={() => setFormData({...formData, affiliation: aff.id})}
                    className={cn(
                      "flex items-center gap-4 p-4 rounded-2xl border transition-all text-left",
                      formData.affiliation === aff.id ? "bg-primary/20 border-primary shadow-lg shadow-primary/10" : "bg-white/5 border-white/10 hover:bg-white/10"
                    )}
                  >
                    <div className={cn("p-2.5 rounded-xl", formData.affiliation === aff.id ? "bg-primary text-primary-foreground" : "bg-secondary text-primary")}>
                      <Icon className="w-5 h-5" />
                    </div>
                    <span className="text-sm font-bold text-white">{aff.label}</span>
                  </button>
                )
              })}
            </div>

            <div className="flex gap-4">
              <button onClick={handleBack} className="w-14 h-14 bg-white/5 border border-white/10 rounded-full flex items-center justify-center text-white"><ArrowLeft className="w-5 h-5" /></button>
              <button 
                onClick={handleNext}
                disabled={!formData.affiliation}
                className="flex-1 h-14 bg-primary text-primary-foreground rounded-full font-black text-xs uppercase tracking-widest transition-all disabled:opacity-50"
              >
                Continue
              </button>
            </div>
          </motion.div>
        )}

        {/* Step 3: Specifics & Mapping */}
        {step === 3 && (
          <motion.div 
            key="step3"
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
            className="space-y-6"
          >
            <div className="text-center space-y-2">
              <h2 className="text-2xl font-black text-white">Localization</h2>
              <p className="text-xs text-muted-foreground font-medium uppercase tracking-widest">Where are you reporting from?</p>
            </div>

            <div className="space-y-4">
              <div className="space-y-2">
                <label className="text-[10px] font-black uppercase tracking-[0.2em] text-primary ml-1">Phone Number (Optional)</label>
                <div className="relative group">
                  <Phone className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground group-focus-within:text-primary transition-colors" />
                  <input 
                    type="tel"
                    value={formData.phone}
                    onChange={e => setFormData({...formData, phone: e.target.value})}
                    placeholder="+231 ..."
                    className="w-full h-14 pl-12 pr-4 bg-white/5 border border-white/10 rounded-2xl text-sm focus:outline-none focus:ring-2 focus:ring-primary/20"
                  />
                </div>
              </div>

              <div className="space-y-2">
                <label className="text-[10px] font-black uppercase tracking-[0.2em] text-primary ml-1">Home District / Community</label>
                <div className="relative group">
                  <MapPin className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground group-focus-within:text-primary transition-colors" />
                  <input 
                    type="text"
                    required
                    value={formData.district}
                    onChange={e => setFormData({...formData, district: e.target.value})}
                    placeholder="e.g. Nimba County, Sanniquellie"
                    className="w-full h-14 pl-12 pr-4 bg-white/5 border border-white/10 rounded-2xl text-sm focus:outline-none focus:ring-2 focus:ring-primary/20"
                  />
                </div>
              </div>

              {/* Functional Verification Logic requested */}
              {(formData.affiliation === 'government' || formData.affiliation === 'ngo') && (
                <div className="space-y-2 animate-in slide-in-from-top-2">
                  <label className="text-[10px] font-black uppercase tracking-[0.2em] text-orange-400 ml-1">Work ID / Access Code</label>
                  <div className="relative group">
                    <ShieldCheck className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-orange-400 group-focus-within:text-orange-400 transition-colors" />
                    <input 
                      type="text"
                      required
                      value={formData.accessCode}
                      onChange={e => setFormData({...formData, accessCode: e.target.value})}
                      placeholder="MME-XXXX-XXXX"
                      className="w-full h-14 pl-12 pr-4 bg-orange-400/5 border border-orange-400/20 rounded-2xl text-sm focus:outline-none focus:ring-2 focus:ring-orange-400/20 text-orange-400"
                    />
                  </div>
                  <p className="text-[9px] text-muted-foreground italic px-2">Verification is mandatory for official affiliation roles.</p>
                </div>
              )}
            </div>

            <div className="flex gap-4">
              <button onClick={handleBack} className="w-14 h-14 bg-white/5 border border-white/10 rounded-full flex items-center justify-center text-white"><ArrowLeft className="w-5 h-5" /></button>
              <button 
                onClick={handleNext}
                disabled={!formData.district || ((formData.affiliation === 'government' || formData.affiliation === 'ngo') && !formData.accessCode)}
                className="flex-1 h-14 bg-primary text-primary-foreground rounded-full font-black text-xs uppercase tracking-widest transition-all disabled:opacity-50"
              >
                Continue
              </button>
            </div>
          </motion.div>
        )}

        {/* Step 4: Consent Policy */}
        {step === 4 && (
          <motion.div 
            key="step4"
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
            className="space-y-8"
          >
            <div className="text-center space-y-2">
              <h2 className="text-2xl font-black text-white italic underline decoration-primary decoration-4 underline-offset-4">Legal Shield</h2>
              <p className="text-sm text-muted-foreground font-medium">Protecting you, protecting Liberia.</p>
            </div>

            <div className="glass-dark p-6 rounded-[2.5rem] border border-white/10 bg-secondary/10 space-y-4">
              <h3 className="text-xs font-black uppercase tracking-widest text-primary">Whistleblower Mandate</h3>
              <p className="text-[10px] text-muted-foreground leading-relaxed">
                By registering, you acknowledge that all information provided is true to your best knowledge. Unā Gāy protects your identity via military-grade encryption and will never share your PII without judicial mandate.
              </p>
              <div className="flex items-start gap-3 pt-4 border-t border-white/5">
                <input 
                  type="checkbox"
                  id="consent"
                  checked={formData.consent}
                  onChange={e => setFormData({...formData, consent: e.target.checked})}
                  className="mt-1 w-4 h-4 bg-primary text-primary rounded border-white/10"
                />
                <label htmlFor="consent" className="text-[10px] font-medium text-white/80 leading-relaxed cursor-pointer">
                  I accept the whistleblower guidelines, privacy policy and consent to verification outreach for investigative validation.
                </label>
              </div>
            </div>

            <div className="flex gap-4">
              <button onClick={handleBack} className="w-14 h-14 bg-white/5 border border-white/10 rounded-full flex items-center justify-center text-white"><ArrowLeft className="w-5 h-5" /></button>
              <button 
                onClick={handleSubmit}
                disabled={isLoading || !formData.consent}
                className="flex-1 h-14 bg-primary text-primary-foreground rounded-full font-black text-xs uppercase tracking-widest transition-all shadow-lg shadow-primary/20 flex items-center justify-center gap-2 group disabled:opacity-50"
              >
                {isLoading ? <Loader2 className="w-5 h-5 animate-spin" /> : <>Finalize Authority <ShieldCheck className="w-4 h-4 group-hover:scale-125 transition-transform" /></>}
              </button>
            </div>
          </motion.div>
        )}

        {/* Step 5: OTP Verification */}
        {step === 5 && (
          <motion.div 
            key="step5"
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
            className="space-y-8"
          >
            <div className="text-center space-y-2">
              <h2 className="text-2xl font-black text-white">Verify Identity</h2>
              <p className="text-xs text-muted-foreground uppercase tracking-widest font-bold">Input the 8-digit code sent to your inbox</p>
            </div>

            <div className="grid grid-cols-4 sm:grid-cols-8 gap-2">
              {otp.map((digit, idx) => (
                <input
                  key={idx}
                  id={`otp-${idx}`}
                  type="text"
                  inputMode="numeric"
                  maxLength={1}
                  value={digit}
                  onChange={e => handleOtpChange(idx, e.target.value)}
                  className="w-full aspect-square text-center text-xl font-black bg-white/5 border border-white/10 rounded-2xl focus:outline-none focus:ring-2 focus:ring-primary/20 text-white"
                />
              ))}
            </div>

            <button 
              onClick={handleVerify}
              disabled={isLoading || otp.some(v => !v)}
              className="w-full h-14 bg-primary text-primary-foreground rounded-full font-black text-xs uppercase tracking-widest transition-all shadow-lg shadow-primary/20 flex items-center justify-center gap-2 disabled:opacity-50"
            >
              {isLoading ? <Loader2 className="w-5 h-5 animate-spin" /> : <>Verify Credentials <ShieldCheck className="w-4 h-4" /></>}
            </button>
            
            <button 
              onClick={() => setStep(1)}
              className="w-full text-[10px] font-bold text-muted-foreground uppercase tracking-widest hover:text-primary transition-colors"
            >
              Back to Start
            </button>
          </motion.div>
        )}

        {/* Step 6: Success Finalization */}
        {step === 6 && (
          <motion.div 
            key="step6"
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            className="flex flex-col items-center justify-center py-10 space-y-8"
          >
            <div className="relative">
              <div className="w-24 h-24 bg-green-500/20 rounded-full flex items-center justify-center border border-green-500/30">
                <ShieldCheck className="w-12 h-12 text-green-500" />
              </div>
              <div className="absolute inset-0 bg-green-500/10 rounded-full animate-ping" />
            </div>
            
            <div className="text-center space-y-2">
              <h2 className="text-2xl font-black text-white italic tracking-tighter">Account Established</h2>
              <p className="text-xs text-muted-foreground uppercase tracking-widest font-bold">Your journey as an investigator begins.</p>
            </div>
            
            <p className="text-[10px] text-muted-foreground italic max-w-[200px] text-center">
              Redirecting you to the Unā Gāy command center...
            </p>
          </motion.div>
        )}
      </AnimatePresence>

      {step < 5 && (
        <div className="text-center pt-8 border-t border-white/5">
          <p className="text-xs text-muted-foreground font-medium">
            Already registered?{" "}
            <Link href="/auth/login" className="text-primary font-bold hover:underline">
              Log in securely
            </Link>
          </p>
        </div>
      )}
    </div>
  )
}
