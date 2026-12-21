import { useState } from 'react'
import { useNavigate } from 'react-router'
import { ArrowLeft, Zap, Droplets, Wifi, Smartphone, Tv, CheckCircle } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'

const providers = [
  { id: 'sodeci', name: 'SODECI', icon: Droplets, color: 'text-blue-400', category: 'Eau' },
  { id: 'cie', name: 'CIE', icon: Zap, color: 'text-yellow-400', category: 'Électricité' },
  { id: 'mtn', name: 'MTN CI', icon: Smartphone, color: 'text-yellow-500', category: 'Téléphonie' },
  { id: 'orange', name: 'Orange CI', icon: Smartphone, color: 'text-orange-400', category: 'Téléphonie' },
  { id: 'canal', name: 'Canal+', icon: Tv, color: 'text-red-400', category: 'TV' },
  { id: 'wifi', name: 'Internet', icon: Wifi, color: 'text-purple-400', category: 'Internet' },
]

export default function Bills() {
  const [step, setStep] = useState<'select' | 'pay' | 'done'>('select')
  const [selected, setSelected] = useState<typeof providers[0] | null>(null)
  const [ref, setRef] = useState('')
  const [amount, setAmount] = useState('')
  const nav = useNavigate()

  return (
    <div className="min-h-screen bg-slate-950 text-white">
      <div className="max-w-sm mx-auto px-6 py-6">
        <div className="flex items-center gap-3 mb-6">
          <button onClick={() => step === 'select' ? nav('/dashboard') : setStep('select')}>
            <ArrowLeft className="w-5 h-5 text-slate-400" />
          </button>
          <h1 className="text-lg font-bold">Paiement de factures</h1>
        </div>

        {step === 'select' && (
          <div className="space-y-3">
            <p className="text-sm text-slate-400 mb-3">Sélectionnez un fournisseur</p>
            {providers.map(p => (
              <button
                key={p.id}
                onClick={() => { setSelected(p); setStep('pay') }}
                className="w-full flex items-center gap-3 bg-slate-900 border border-slate-800 rounded-xl p-4 hover:border-blue-500 transition text-left"
              >
                <div className={`w-10 h-10 bg-slate-800 rounded-lg flex items-center justify-center ${p.color}`}>
                  <p.icon className="w-5 h-5" />
                </div>
                <div>
                  <p className="font-medium">{p.name}</p>
                  <p className="text-xs text-slate-500">{p.category}</p>
                </div>
              </button>
            ))}
          </div>
        )}

        {step === 'pay' && selected && (
          <div className="space-y-4">
            <div className="flex items-center gap-2 mb-4">
              <div className={`w-8 h-8 bg-slate-800 rounded-lg flex items-center justify-center ${selected.color}`}>
                <selected.icon className="w-4 h-4" />
              </div>
              <span className="font-medium">{selected.name}</span>
            </div>
            <div>
              <label className="text-xs text-slate-400 block mb-1">Référence facture</label>
              <Input className="bg-slate-900 border-slate-700 text-white" placeholder="Ex: 12345678"
                value={ref} onChange={e => setRef(e.target.value)} />
            </div>
            <div>
              <label className="text-xs text-slate-400 block mb-1">Montant (FCFA)</label>
              <Input className="bg-slate-900 border-slate-700 text-white" placeholder="0"
                value={amount} onChange={e => setAmount(e.target.value.replace(/\D/g, ''))} />
            </div>
            <div className="bg-slate-900 rounded-xl p-3 text-sm">
              <div className="flex justify-between">
                <span className="text-slate-400">Frais</span>
                <span>0 FCFA</span>
              </div>
              <div className="flex justify-between font-semibold mt-1">
                <span>Total</span>
                <span>{(parseInt(amount) || 0).toLocaleString()} FCFA</span>
              </div>
            </div>
            <Button onClick={() => setStep('done')} disabled={!ref || !amount} className="w-full bg-blue-500 hover:bg-blue-600">
              Payer
            </Button>
          </div>
        )}

        {step === 'done' && (
          <div className="text-center py-12 space-y-4">
            <CheckCircle className="w-16 h-16 text-green-400 mx-auto" />
            <h2 className="text-xl font-bold">Paiement effectué !</h2>
            <p className="text-sm text-slate-400">{selected?.name} · {(parseInt(amount)||0).toLocaleString()} FCFA</p>
            <Button onClick={() => nav('/dashboard')} className="bg-blue-500 hover:bg-blue-600">Retour</Button>
          </div>
        )}
      </div>
    </div>
  )
}
