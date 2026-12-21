import { useState } from 'react'
import { Link, useNavigate } from 'react-router'
import { Smartphone, Fingerprint, ArrowRight } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'

export default function Login() {
  const [phone, setPhone] = useState('+225 ')
  const [step, setStep] = useState<'phone' | 'otp'>('phone')
  const [otp, setOtp] = useState('')
  const nav = useNavigate()

  const handlePhone = () => {
    if (phone.length > 8) setStep('otp')
  }

  const handleOtp = () => {
    if (otp.length === 6) nav('/dashboard')
  }

  return (
    <div className="min-h-screen bg-slate-950 text-white flex flex-col">
      <div className="flex-1 flex flex-col justify-center px-6 max-w-sm mx-auto w-full">
        <div className="text-center mb-8">
          <div className="w-16 h-16 bg-blue-500/20 rounded-2xl flex items-center justify-center mx-auto mb-4">
            <Smartphone className="w-8 h-8 text-blue-400" />
          </div>
          <h1 className="text-2xl font-bold">FINTECH-CI</h1>
          <p className="text-slate-400 text-sm mt-1">Connexion sécurisée</p>
        </div>

        {step === 'phone' ? (
          <div className="space-y-4">
            <div>
              <label className="text-xs text-slate-400 mb-1 block">Numéro de téléphone</label>
              <Input
                value={phone}
                onChange={e => setPhone(e.target.value)}
                className="bg-slate-900 border-slate-700 text-white"
                placeholder="+225 07 XX XX XX XX"
              />
            </div>
            <Button onClick={handlePhone} className="w-full bg-blue-500 hover:bg-blue-600">
              Continuer <ArrowRight className="w-4 h-4 ml-2" />
            </Button>
            <div className="text-center">
              <Link to="/" className="text-xs text-slate-500 hover:text-slate-300">Retour</Link>
            </div>
          </div>
        ) : (
          <div className="space-y-4">
            <div className="text-center mb-4">
              <p className="text-sm text-slate-300">Code envoyé à {phone}</p>
            </div>
            <div>
              <label className="text-xs text-slate-400 mb-1 block">Code OTP (6 chiffres)</label>
              <Input
                value={otp}
                onChange={e => setOtp(e.target.value.replace(/\D/g, '').slice(0, 6))}
                className="bg-slate-900 border-slate-700 text-white text-center tracking-widest text-lg"
                placeholder="------"
                maxLength={6}
              />
            </div>
            <Button onClick={handleOtp} className="w-full bg-blue-500 hover:bg-blue-600">
              <Fingerprint className="w-4 h-4 mr-2" /> Vérifier
            </Button>
            <button onClick={() => setStep('phone')} className="text-xs text-slate-500 hover:text-slate-300 w-full text-center">
              Modifier le numéro
            </button>
          </div>
        )}
      </div>
    </div>
  )
}
