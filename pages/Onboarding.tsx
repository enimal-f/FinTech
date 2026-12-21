import { useState } from 'react'
import { useNavigate } from 'react-router'
import { User, Camera, FileText, CheckCircle, ChevronRight, ChevronLeft } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Progress } from '@/components/ui/progress'

export default function Onboarding() {
  const [step, setStep] = useState(1)
  const nav = useNavigate()
  const totalSteps = 4

  const next = () => {
    if (step < totalSteps) setStep(step + 1)
    else nav('/dashboard')
  }

  const prev = () => {
    if (step > 1) setStep(step - 1)
  }

  return (
    <div className="min-h-screen bg-slate-950 text-white">
      <div className="max-w-sm mx-auto px-6 py-8">
        <div className="flex items-center justify-between mb-6">
          <button onClick={prev} className={`text-slate-400 ${step === 1 ? 'invisible' : ''}`}>
            <ChevronLeft className="w-5 h-5" />
          </button>
          <span className="text-xs text-slate-500">Étape {step}/{totalSteps}</span>
          <div className="w-5" />
        </div>
        <Progress value={(step / totalSteps) * 100} className="mb-8 h-1" />

        {step === 1 && (
          <div className="space-y-4">
            <h2 className="text-xl font-bold">Identité</h2>
            <p className="text-sm text-slate-400">KYC Niveau 1 — Informations de base</p>
            <div className="space-y-3">
              <div>
                <label className="text-xs text-slate-400 block mb-1">Prénom</label>
                <Input className="bg-slate-900 border-slate-700 text-white" placeholder="Jean" />
              </div>
              <div>
                <label className="text-xs text-slate-400 block mb-1">Nom</label>
                <Input className="bg-slate-900 border-slate-700 text-white" placeholder="Kouassi" />
              </div>
              <div>
                <label className="text-xs text-slate-400 block mb-1">Date de naissance</label>
                <Input type="date" className="bg-slate-900 border-slate-700 text-white" />
              </div>
            </div>
          </div>
        )}

        {step === 2 && (
          <div className="space-y-4">
            <h2 className="text-xl font-bold">Pièce d'identité</h2>
            <p className="text-sm text-slate-400">KYC Niveau 1 — Vérification documentaire</p>
            <div className="grid grid-cols-2 gap-3">
              <button className="border-2 border-dashed border-slate-700 rounded-xl p-6 text-center hover:border-blue-500 transition">
                <Camera className="w-8 h-8 text-slate-500 mx-auto mb-2" />
                <p className="text-xs text-slate-400">Recto CNI</p>
              </button>
              <button className="border-2 border-dashed border-slate-700 rounded-xl p-6 text-center hover:border-blue-500 transition">
                <Camera className="w-8 h-8 text-slate-500 mx-auto mb-2" />
                <p className="text-xs text-slate-400">Verso CNI</p>
              </button>
            </div>
            <div>
              <label className="text-xs text-slate-400 block mb-1">Numéro CNI</label>
              <Input className="bg-slate-900 border-slate-700 text-white" placeholder="CIXXXXXXX" />
            </div>
          </div>
        )}

        {step === 3 && (
          <div className="space-y-4">
            <h2 className="text-xl font-bold">Selfie & Vérification</h2>
            <p className="text-sm text-slate-400">KYC Niveau 2 — Liveness detection</p>
            <div className="border-2 border-dashed border-slate-700 rounded-xl p-10 text-center">
              <User className="w-12 h-12 text-slate-500 mx-auto mb-3" />
              <p className="text-sm text-slate-400">Prenez un selfie pour vérification biométrique</p>
              <Button variant="outline" className="mt-4 border-slate-600 text-slate-300">
                <Camera className="w-4 h-4 mr-2" /> Capturer
              </Button>
            </div>
            <div className="flex items-start gap-2 bg-blue-500/10 rounded-lg p-3">
              <FileText className="w-4 h-4 text-blue-400 mt-0.5 shrink-0" />
              <p className="text-xs text-blue-300">Vos données sont chiffrées AES-256 et stockées conformément à la réglementation BCEAO.</p>
            </div>
          </div>
        )}

        {step === 4 && (
          <div className="text-center space-y-4 py-8">
            <CheckCircle className="w-16 h-16 text-green-400 mx-auto" />
            <h2 className="text-xl font-bold">Compte vérifié !</h2>
            <p className="text-sm text-slate-400">
              Votre compte est maintenant actif avec un plafond de <span className="text-white font-medium">500 000 FCFA</span> par transaction.
            </p>
            <p className="text-xs text-slate-500">
              Pour augmenter vos plafonds (KYC Niveau 3), complétez votre profil avec un justificatif de domicile et un relevé bancaire.
            </p>
          </div>
        )}

        <Button onClick={next} className="w-full mt-8 bg-blue-500 hover:bg-blue-600">
          {step === totalSteps ? 'Accéder au wallet' : 'Continuer'} <ChevronRight className="w-4 h-4 ml-2" />
        </Button>
      </div>
    </div>
  )
}
