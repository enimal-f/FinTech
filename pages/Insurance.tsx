import { useState } from 'react'
import { useNavigate } from 'react-router'
import { ArrowLeft, Shield, Heart, Home, Car, CheckCircle } from 'lucide-react'
import { Button } from '@/components/ui/button'

const covers = [
  { id: 'accident', name: 'Accident de vie', price: 1500, icon: Shield, color: 'text-blue-400', desc: 'Indemnisation en cas d\'accident corporel' },
  { id: 'sante', name: 'Santé +', price: 3500, icon: Heart, color: 'text-red-400', desc: 'Hospitalisation & soins (plafond 500 K)' },
  { id: 'habitat', name: 'Mon logis', price: 2000, icon: Home, color: 'text-green-400', desc: 'Incendie, dégâts des eaux, vol' },
  { id: 'transport', name: 'Mon véhicule', price: 5000, icon: Car, color: 'text-purple-400', desc: 'Responsabilité civile + dommages' },
]

export default function Insurance() {
  const [step, setStep] = useState<'list' | 'confirm' | 'done'>('list')
  const [selected, setSelected] = useState<typeof covers[0] | null>(null)
  const nav = useNavigate()

  return (
    <div className="min-h-screen bg-slate-950 text-white">
      <div className="max-w-sm mx-auto px-6 py-6">
        <div className="flex items-center gap-3 mb-6">
          <button onClick={() => nav('/dashboard')}><ArrowLeft className="w-5 h-5 text-slate-400" /></button>
          <h1 className="text-lg font-bold">Micro-assurance</h1>
        </div>

        {step === 'list' && (
          <div className="space-y-4">
            <p className="text-sm text-slate-400">Souscrivez en 2 clics, prime débitée mensuellement</p>
            {covers.map(c => (
              <button
                key={c.id}
                onClick={() => { setSelected(c); setStep('confirm') }}
                className="w-full flex items-center gap-3 bg-slate-900 border border-slate-800 rounded-xl p-4 hover:border-blue-500 transition text-left"
              >
                <div className={`w-10 h-10 bg-slate-800 rounded-lg flex items-center justify-center ${c.color}`}>
                  <c.icon className="w-5 h-5" />
                </div>
                <div className="flex-1">
                  <p className="font-medium">{c.name}</p>
                  <p className="text-xs text-slate-500">{c.desc}</p>
                </div>
                <div className="text-right">
                  <p className="text-sm font-semibold">{c.price.toLocaleString()}</p>
                  <p className="text-xs text-slate-500">FCFA/mois</p>
                </div>
              </button>
            ))}
          </div>
        )}

        {step === 'confirm' && selected && (
          <div className="space-y-4">
            <div className={`w-12 h-12 bg-slate-800 rounded-xl flex items-center justify-center mx-auto ${selected.color}`}>
              <selected.icon className="w-6 h-6" />
            </div>
            <h2 className="text-center text-xl font-bold">{selected.name}</h2>
            <div className="bg-slate-900 rounded-xl p-4 space-y-3">
              <div className="flex justify-between text-sm">
                <span className="text-slate-400">Prime mensuelle</span>
                <span>{selected.price.toLocaleString()} FCFA</span>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-slate-400">Déduction</span>
                <span>Automatique (wallet)</span>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-slate-400">Durée</span>
                <span>Renouvelable mensuel</span>
              </div>
              <p className="text-xs text-slate-500 pt-2 border-t border-slate-800">
                En souscrivant, vous acceptez les conditions générales du partenaire assureur. La prime sera prélevée automatiquement chaque mois.
              </p>
            </div>
            <Button onClick={() => setStep('done')} className="w-full bg-blue-500 hover:bg-blue-600">
              Souscrire
            </Button>
          </div>
        )}

        {step === 'done' && (
          <div className="text-center py-12 space-y-4">
            <CheckCircle className="w-16 h-16 text-green-400 mx-auto" />
            <h2 className="text-xl font-bold">Assurance activée !</h2>
            <p className="text-sm text-slate-400">{selected?.name} · {selected?.price.toLocaleString()} FCFA/mois</p>
            <Button onClick={() => nav('/dashboard')} className="bg-blue-500 hover:bg-blue-600">Retour</Button>
          </div>
        )}
      </div>
    </div>
  )
}
