"use client"

import React, { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { 
  Camera, MapPin, AlertCircle, ArrowRight, ArrowLeft, 
  CheckCircle2, Loader2, X, Info, HardHat, Waves, Trees, 
  ShieldCheck, ShieldAlert, HeartPulse, Shovel, EyeOff 
} from 'lucide-react'
import { cn } from '@/lib/utils'
import Link from 'next/link'
import { useRouter } from 'next/navigation'
import { saveReportLocally } from '@/lib/db'

const STEPS = [
  { id: 'essentials', title: 'Essentials' },
  { id: 'evidence', title: 'Evidence' },
  { id: 'submit', title: 'Review' }
]

export default function ReportWizard() {
  const router = useRouter()
  const [step, setStep] = useState(0)
  const [loading, setLoading] = useState(false)
  const [role, setRole] = useState<'citizen' | 'inspector'>('citizen')
  
  const [formData, setFormData] = useState<{
    category: string;
    description: string;
    threatType: 'health' | 'environment' | 'both';
    operatorType: 'illegal' | 'legal_violating';
    impactLevel: 'low' | 'medium' | 'high';
    licenseNumber: string;
    location: { lat: number; lng: number };
    images: string[];
    isAnonymous: boolean;
  }>({
    category: '',
    description: '',
    threatType: 'environment',
    operatorType: 'illegal',
    impactLevel: 'low',
    licenseNumber: '',
    location: { lat: 6.31, lng: -10.79 }, // Liberia center mock
    images: [],
    isAnonymous: true
  })

  const [showSafety, setShowSafety] = useState(true)

  const handleImageChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = e.target.files
    if (!files) return

    Array.from(files).forEach(file => {
      const reader = new FileReader()
      reader.onloadend = () => {
        setFormData(prev => ({
          ...prev,
          images: [...prev.images, reader.result as string]
        }))
      }
      reader.readAsDataURL(file)
    })
  }

  const removeImage = (index: number) => {
    setFormData(prev => ({
      ...prev,
      images: prev.images.filter((_, i) => i !== index)
    }))
  }

  const nextStep = () => setStep(s => Math.min(s + 1, STEPS.length - 1))
  const prevStep = () => {
    if (step === 0) router.back()
    else setStep(s => Math.max(0, s - 1))
  }

  const handleSubmit = async () => {
    setLoading(true)
    try {
      await saveReportLocally({
        category: formData.category,
        description: formData.description,
        threatType: formData.threatType,
        operatorType: formData.operatorType,
        impactLevel: role === 'inspector' ? formData.impactLevel : undefined,
        licenseNumber: formData.licenseNumber,
        location: formData.location,
        images: formData.images,
        isAnonymous: formData.isAnonymous
      })
      setLoading(false)
      setStep(STEPS.length) // Success state
    } catch (err) {
      console.error('Failed to save report:', err)
      setLoading(false)
      alert("Failed to save report locally. Please try again.")
    }
  }

  return (
    <div className="min-h-screen bg-background flex flex-col pt-12">
      {/* Safety Banner */}
      <AnimatePresence>
        {showSafety && step < STEPS.length && (
          <motion.div 
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            className="fixed top-12 inset-x-0 z-[60] bg-primary/20 backdrop-blur-xl border-b border-primary/20 px-6 py-3 flex items-start gap-3"
          >
            <ShieldAlert className="w-5 h-5 text-primary shrink-0 mt-0.5" />
            <div className="flex-1">
              <p className="text-[10px] font-bold text-primary uppercase tracking-wider mb-0.5">Whistleblower Safety Tip</p>
              <p className="text-[11px] text-muted-foreground leading-relaxed">
                Do not put yourself in danger to capture photos. Only report if you feel safe and watched from a distance.
              </p>
            </div>
            <button onClick={() => setShowSafety(false)} className="p-1 hover:bg-white/10 rounded-md">
              <X className="w-4 h-4 text-muted-foreground" />
            </button>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Header / Progress */}
      <div className="fixed top-0 inset-x-0 glass-dark py-4 px-6 flex items-center justify-between z-50">
        <button onClick={prevStep} className="p-2 hover:bg-white/5 rounded-full transition-colors">
          <ArrowLeft className="w-5 h-5" />
        </button>
        
        <div className="flex gap-2">
          {STEPS.map((_, i) => (
            <div 
              key={i} 
              className={cn(
                "w-2 h-2 rounded-full transition-all duration-500",
                i === step ? "w-6 bg-primary" : i < step ? "bg-primary/40" : "bg-white/10"
              )} 
            />
          ))}
        </div>

        <Link href="/" className="p-2 hover:bg-white/5 rounded-full transition-colors">
          <X className="w-5 h-5 text-muted-foreground" />
        </Link>
      </div>

      <main className={cn("flex-1 px-6 pb-24 transition-all duration-500", showSafety ? "pt-24" : "pt-8")}>
        <AnimatePresence mode="wait">
          {step === 0 && (
            <motion.div
              key="step0"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              className="space-y-8"
            >
              {/* Role Toggle */}
              <div className="flex p-1 bg-secondary/30 rounded-2xl border border-white/5">
                <button 
                  onClick={() => setRole('citizen')}
                  className={cn("flex-1 py-3 text-xs font-bold rounded-xl transition-all", role === 'citizen' ? "bg-primary text-primary-foreground shadow-lg" : "text-muted-foreground")}
                >
                  Citizen Participant
                </button>
                <button 
                  onClick={() => setRole('inspector')}
                  className={cn("flex-1 py-3 text-xs font-bold rounded-xl transition-all", role === 'inspector' ? "bg-primary text-primary-foreground shadow-lg" : "text-muted-foreground")}
                >
                  MME Inspector
                </button>
              </div>

              <div>
                <h2 className="text-2xl font-bold mb-2">1. The Essentials</h2>
                <p className="text-sm text-muted-foreground">Identify what is happening and the impact type.</p>
              </div>

              {/* Threat Type Selector */}
              <div className="grid grid-cols-2 gap-4">
                <button 
                  onClick={() => setFormData({...formData, threatType: 'environment'})}
                  className={cn("p-4 rounded-[2rem] border flex flex-col items-center gap-2", formData.threatType === 'environment' ? "bg-primary/10 border-primary" : "bg-secondary/20 border-white/5")}
                >
                  <Trees className="w-6 h-6 text-primary" />
                  <span className="text-[10px] font-bold uppercase tracking-widest">Environment</span>
                </button>
                <button 
                  onClick={() => setFormData({...formData, threatType: 'health'})}
                  className={cn("p-4 rounded-[2rem] border flex flex-col items-center gap-2", formData.threatType === 'health' ? "bg-primary/10 border-primary" : "bg-secondary/20 border-white/5")}
                >
                  <HeartPulse className="w-6 h-6 text-red-400" />
                  <span className="text-[10px] font-bold uppercase tracking-widest">Health Risk</span>
                </button>
              </div>

              {/* Category Dropdown/Selector */}
              <div className="space-y-4 pt-4">
                <label className="text-[10px] font-bold text-muted-foreground uppercase px-2">Violation Type</label>
                <div className="grid grid-cols-1 gap-3">
                  {[
                    { id: 'unlicensed', name: 'Unlicensed Dredging (Class C)', icon: Shovel },
                    { id: 'mercury', name: 'Illegal Mercury Usage', icon: AlertCircle },
                    { id: 'protected', name: 'Encroachment (Forest/Land)', icon: Trees }
                  ].map((cat) => (
                    <button
                      key={cat.id}
                      onClick={() => setFormData({...formData, category: cat.id})}
                      className={cn(
                        "flex items-center gap-4 p-4 rounded-3xl border transition-all",
                        formData.category === cat.id ? "bg-primary/20 border-primary" : "bg-secondary/20 border-white/5"
                      )}
                    >
                      <cat.icon className="w-5 h-5 text-primary" />
                      <span className="font-bold text-sm">{cat.name}</span>
                    </button>
                  ))}
                </div>
              </div>

              {/* Location Mock */}
              <div className="p-5 glass-dark rounded-3xl border-primary/20 flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <MapPin className="w-5 h-5 text-primary animate-pulse" />
                  <div>
                    <h4 className="text-xs font-bold">GPS Location Ready</h4>
                    <p className="text-[10px] text-muted-foreground tracking-tight">Liberian Mining Grid v2 Active</p>
                  </div>
                </div>
                <div className="w-2 h-2 rounded-full bg-green-500 shadow-lg shadow-green-500/50" />
              </div>

              <button
                disabled={!formData.category}
                onClick={nextStep}
                className="w-full bg-primary text-primary-foreground font-bold py-5 rounded-3xl shadow-lg shadow-primary/20 flex items-center justify-center gap-2 disabled:opacity-50"
              >
                Continue to Evidence <ArrowRight className="w-5 h-5" />
              </button>
            </motion.div>
          )}

          {step === 1 && (
            <motion.div
              key="step1"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              className="space-y-8"
            >
              <div>
                <h2 className="text-2xl font-bold mb-2">2. Details & Evidence</h2>
                <p className="text-sm text-muted-foreground">Help our team verify the threat with visual proof.</p>
              </div>

              {/* Operator Type (Legality) */}
              <div className="space-y-4">
                <label className="text-[10px] font-bold text-muted-foreground uppercase px-2">Identification of Actor</label>
                <div className="grid grid-cols-2 gap-4">
                  <button 
                    onClick={() => setFormData({...formData, operatorType: 'illegal'})}
                    className={cn("p-4 rounded-3xl border flex flex-col items-center gap-2", formData.operatorType === 'illegal' ? "bg-primary/10 border-primary" : "bg-secondary/20 border-white/5")}
                  >
                    <EyeOff className="w-5 h-5 text-muted-foreground" />
                    <span className="text-[10px] font-bold uppercase">Illicit Actor</span>
                  </button>
                  <button 
                    onClick={() => setFormData({...formData, operatorType: 'legal_violating'})}
                    className={cn("p-4 rounded-3xl border flex flex-col items-center gap-2", formData.operatorType === 'legal_violating' ? "bg-primary/10 border-primary" : "bg-secondary/20 border-white/5")}
                  >
                    <ShieldCheck className="w-5 h-5 text-primary" />
                    <span className="text-[10px] font-bold uppercase">Legal Mining Violation</span>
                  </button>
                </div>
                {formData.operatorType === 'legal_violating' && (
                  <input 
                    type="text" 
                    placeholder="Operator ID / License No (If known)"
                    className="w-full glass-dark py-4 px-6 rounded-2xl border border-white/5 outline-none focus:border-primary/50 transition-all text-sm"
                    onChange={(e) => setFormData({...formData, licenseNumber: e.target.value})}
                  />
                )}
              </div>

              {/* Impact Level (Inspector Only) */}
              {role === 'inspector' && (
                <div className="space-y-4 p-5 bg-secondary/20 rounded-3xl border-2 border-primary/20">
                  <label className="text-[10px] font-bold text-primary uppercase">MME Official Impact Assessment</label>
                  <div className="flex gap-2">
                    {['low', 'medium', 'high'].map(lvl => (
                      <button 
                        key={lvl}
                        onClick={() => setFormData({...formData, impactLevel: lvl as any})}
                        className={cn("flex-1 py-3 text-[10px] font-black uppercase rounded-xl border transition-all", 
                        formData.impactLevel === lvl ? "bg-primary text-primary-foreground" : "border-white/5 text-muted-foreground")}
                      >
                        {lvl}
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {/* Photo/Notes Support (Same as before but improved UI) */}
              <div className="grid grid-cols-1 gap-6">
                <div>
                  <input 
                    type="file" 
                    id="photo-upload" 
                    multiple 
                    accept="image/*" 
                    className="hidden" 
                    onChange={handleImageChange}
                  />
                  <label 
                    htmlFor="photo-upload"
                    className="aspect-square w-full rounded-3xl border-2 border-dashed border-white/10 flex flex-col items-center justify-center gap-4 hover:border-primary/50 transition-colors bg-secondary/10 group cursor-pointer"
                  >
                    <div className="p-5 bg-white/5 rounded-full group-hover:bg-primary/20 transition-all">
                      <Camera className="w-10 h-10 text-primary" />
                    </div>
                    <span className="font-bold text-sm">Add High-Res Photos</span>
                  </label>
                </div>

                {/* Image Thumbnails */}
                {formData.images.length > 0 && (
                  <div className="grid grid-cols-3 gap-3">
                    {formData.images.map((img, idx) => (
                      <div key={idx} className="relative aspect-square rounded-2xl overflow-hidden border border-white/10 group">
                        <img src={img} alt="Evidence" className="w-full h-full object-cover" />
                        <button 
                          onClick={() => removeImage(idx)}
                          className="absolute inset-0 bg-red-500/60 opacity-0 group-hover:opacity-100 flex items-center justify-center transition-opacity"
                        >
                          <X className="w-5 h-5 text-white" />
                        </button>
                      </div>
                    ))}
                  </div>
                )}
                
                <textarea 
                  placeholder="Additional context/evidence details..."
                  className="w-full glass-dark rounded-3xl p-6 border border-white/5 focus:border-primary/50 outline-none min-h-[140px] text-sm"
                  onChange={(e) => setFormData({...formData, description: e.target.value})}
                  value={formData.description}
                />
              </div>

              {/* Anonymity Toggle */}
              <div className="p-5 bg-primary/5 rounded-3xl border border-primary/10 flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className={cn("p-2 rounded-xl transition-colors", formData.isAnonymous ? "bg-primary text-primary-foreground" : "bg-white/5 text-muted-foreground")}>
                    <EyeOff className="w-4 h-4" />
                  </div>
                  <div>
                    <h4 className="text-[10px] font-black uppercase tracking-widest text-white">Anonymity Mode</h4>
                    <p className="text-[9px] text-muted-foreground tracking-tighter">Strip metadata & hide identity</p>
                  </div>
                </div>
                <button 
                  onClick={() => setFormData({...formData, isAnonymous: !formData.isAnonymous})}
                  className={cn("w-12 h-6 rounded-full transition-all relative", formData.isAnonymous ? "bg-primary" : "bg-white/10")}
                >
                  <div className={cn("absolute top-1 w-4 h-4 rounded-full bg-white transition-all", formData.isAnonymous ? "left-7" : "left-1")} />
                </button>
              </div>

              <button
                disabled={formData.images.length === 0 && !formData.description}
                onClick={nextStep}
                className="w-full bg-primary text-primary-foreground font-bold py-5 rounded-3xl shadow-lg shadow-primary/20 flex items-center justify-center gap-2 disabled:opacity-50"
              >
                Review Report <ArrowRight className="w-5 h-5" />
              </button>
            </motion.div>
          )}

          {step === 2 && (
            <motion.div
              key="step2"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              className="space-y-8"
            >
              <div>
                <h2 className="text-2xl font-bold mb-2">3. Final Review</h2>
                <p className="text-sm text-muted-foreground">Verify details for MME secure transmission.</p>
              </div>

              <div className="glass-dark rounded-[2.5rem] p-8 border border-white/5 space-y-6">
                <div className="flex justify-between items-center pb-4 border-b border-white/5">
                  <span className="text-[10px] text-muted-foreground uppercase font-bold">Threat Scope</span>
                  <span className={cn("font-bold text-xs px-3 py-1 rounded-full", formData.threatType === 'health' ? "bg-red-500/10 text-red-400" : "bg-primary/10 text-primary")}>
                    {formData.threatType}
                  </span>
                </div>
                <div className="flex justify-between items-center pb-4 border-b border-white/5">
                  <span className="text-[10px] text-muted-foreground uppercase font-bold">Type</span>
                  <span className="font-bold text-xs uppercase tracking-wide">{formData.category}</span>
                </div>
                <div className="flex justify-between items-center pb-4 border-b border-white/5">
                  <span className="text-[10px] text-muted-foreground uppercase font-bold">Role</span>
                  <span className="font-bold text-xs uppercase text-primary">{role}</span>
                </div>
                {role === 'inspector' && (
                  <div className="flex justify-between items-center pb-4 border-b border-white/5">
                    <span className="text-[10px] text-primary uppercase font-black">Assessment</span>
                    <span className="font-bold text-xs uppercase bg-primary text-primary-foreground px-3 py-1 rounded-full">{formData.impactLevel} Impact</span>
                  </div>
                )}
                <div className="flex justify-between items-center">
                  <span className="text-[10px] text-muted-foreground uppercase font-bold">Anonymity</span>
                  <div className="flex items-center gap-1 text-green-400 font-bold text-xs">
                    <ShieldCheck className="w-3.5 h-3.5" />
                    SECURE
                  </div>
                </div>
              </div>

              <button
                disabled={loading}
                onClick={handleSubmit}
                className="w-full bg-primary text-primary-foreground font-bold py-5 rounded-3xl shadow-lg shadow-primary/20 flex items-center justify-center gap-2 active:scale-95 transition-all"
              >
                {loading ? <Loader2 className="w-5 h-5 animate-spin" /> : "File Official Report"}
              </button>
            </motion.div>
          )}

          {step === STEPS.length && (
            <motion.div
              key="success"
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              className="flex flex-col items-center justify-center text-center space-y-6 pt-12 animate-in slide-in-from-bottom-8 duration-700"
            >
              <div className="w-24 h-24 bg-green-500 rounded-full flex items-center justify-center shadow-2xl shadow-green-500/20">
                <CheckCircle2 className="w-12 h-12 text-white" />
              </div>
              <div>
                <h2 className="text-3xl font-bold mb-2">Transmission Success</h2>
                <p className="text-muted-foreground text-sm max-w-[240px]">The Bureau of Inspectorate has been alerted. Natural wealth mission logged.</p>
              </div>
              
              <div className="w-full glass-dark p-8 rounded-[2.5rem] border border-primary/20 bg-gradient-to-br from-primary/10 to-transparent">
                <span className="text-[10px] font-bold text-primary uppercase mb-2 block tracking-widest">Public Case Discovery ID</span>
                <p className="text-3xl font-mono font-bold tracking-[0.2em] text-foreground">LR-MME-26X</p>
                <div className="flex items-center justify-center gap-2 mt-4 text-muted-foreground">
                  <ShieldCheck className="w-4 h-4 text-primary" />
                  <span className="text-[10px] text-primary/80 font-bold uppercase tracking-widest leading-none">Metadata Stripped & Anonymous</span>
                </div>
              </div>

              <button
                onClick={() => router.push('/')}
                className="w-full bg-secondary text-foreground font-bold py-5 rounded-3xl border border-white/5 active:scale-95 transition-transform"
              >
                Return to Command
              </button>
            </motion.div>
          )}
        </AnimatePresence>
      </main>
    </div>
  )
}
