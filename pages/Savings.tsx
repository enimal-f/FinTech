import { useState } from 'react'
import { useNavigate } from 'react-router'
import { ArrowLeft, PiggyBank, Target, Plus, CheckCircle } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Progress } from '@/components/ui/progress'

const plans = [
  { id: 'epargne', name: 'Épargne libre', rate: '3,5 %', desc: 'Retrait à tout moment', color: 'bg-blue-500/20 text-blue-400' },
  { id: 'objectif', name: 'Objectif', rate: '5,5 %', desc: 'Versement automatique', color: 'bg-green-500/20 text-green-400' },
  { id: 'verrou', name: 'Verrouillé', rate: '7,0 %', desc: 'Blocage 6–12 mois', color: 'bg-purple-500/20 text-purple-400' },
]

export default function Savings() {
  const [step, setStep] = useState<'list' | 'create' | 'done'>('list')
  const [selected, setSelected] = useState<typeof plans[0] | null>(null)
  const [goal, setGoal] = useState({ name: '', target: '', monthly: '' })
  const nav = useNavigate()

  const mySavings = [
    { name: 'Voyage Paris', target: 500000, current: 235000, rate: '5,5 %', months: 8 },
    { name: 'Fonds urgence', target: 300000, current: 120000, rate: '3,5 %', months: 4 },
  ]

  return (
    <div className="min-h-screen bg-slate-950 text-white">
      <div className="max-w-sm mx-auto px-6 py-6">
        <div className="flex items-center gap-3 mb-6">
          <button onClick={() => nav('/dashboard')}><ArrowLeft className="w-5 h-5 text-slate-400" /></button>
          <h1 className="text-lg font-bold">Épargne</h1>
        </div>

        {step === 'list' && (
          <div className="space-y-4">
            {/* My savings */}
            <h2 className="text-sm font-semibold text-slate-400">Mes objectifs</h2>
            {mySavings.map((s, i) => (
              <div key={i} className="bg-slate-900 rounded-xl p-4">
                <div className="flex justify-between mb-2">
                  <span className="font-medium">{s.name}</span>
                  <span className="text-xs text-green-400">{s.rate}/an</span>
                </div>
                <Progress value={(s.current / s.target) * 100} className="h-2 mb-2" />
                <div className="flex justify-between text-xs text-slate-500">
                  <span>{s.current.toLocaleString()} FCFA</span>
                  <span>{s.target.toLocaleString()} FCFA</span>
                </div>
              </div>
            ))}

            {/* Create new */}
            <h2 className="text-sm font-semibold text-slate-400 mt-6">Nouvel objectif</h2>
            <div className="space-y-3">
              {plans.map(p => (
                <button
                  key={p.id}
                  onClick={() => { setSelected(p); setStep('create') }}
                  className="w-full flex items-center gap-3 bg-slate-900 border border-slate-800 rounded-xl p-4 hover:border-blue-500 transition text-left"
                >
                  <div className={`w-10 h-10 ${p.color} rounded-lg flex items-center justify-center`}>
                    <PiggyBank className="w-5 h-5" />
                  </div>
                  <div className="flex-1">
                    <p className="font-medium">{p.name}</p>
                    <p className="text-xs text-slate-500">{p.desc}</p>
                  </div>
                  <div className="text-right">
                    <p className="text-sm font-semibold text-green-400">{p.rate}</p>
                    <p className="text-xs text-slate-500">/ an</p>
                  </div>
                </button>
              ))}
            </div>
          </div>
        )}

        {step === 'create' && selected && (
          <div className="space-y-4">
            <div className={`w-12 h-12 ${selected.color} rounded-xl flex items-center justify-center mx-auto mb-2`}>
              <Target className="w-6 h-6" />
            </div>
            <h2 className="text-center text-xl font-bold">{selected.name}</h2>
            <p className="text-center text-sm text-slate-400">{selected.desc} · {selected.rate}/an</p>

            <div>
              <label className="text-xs text-slate-400 block mb-1">Nom de l'objectif</label>
              <Input className="bg-slate-900 border-slate-700 text-white" placeholder="Ex: Voyage, Scolarité..."
                value={goal.name} onChange={e => setGoal({...goal, name: e.target.value})} />
            </div>
            <div>
              <label className="text-xs text-slate-400 block mb-1">Montant cible (FCFA)</label>
              <Input className="bg-slate-900 border-slate-700 text-white" placeholder="500000"
                value={goal.target} onChange={e => setGoal({...goal, target: e.target.value.replace(/\D/g, '')})} />
            </div>
            <div>
              <label className="text-xs text-slate-400 block mb-1">Versement mensuel auto (FCFA)</label>
              <Input className="bg-slate-900 border-slate-700 text-white" placeholder="25000"
                value={goal.monthly} onChange={e => setGoal({...goal, monthly: e.target.value.replace(/\D/g, '')})} />
            </div>
            <Button onClick={() => setStep('done')} className="w-full bg-green-500 hover:bg-green-600">
              <Plus className="w-4 h-4 mr-2" /> Créer l'objectif
            </Button>
          </div>
        )}

        {step === 'done' && (
          <div className="text-center py-12 space-y-4">
            <CheckCircle className="w-16 h-16 text-green-400 mx-auto" />
            <h2 className="text-xl font-bold">Objectif créé !</h2>
            <p className="text-sm text-slate-400">{goal.name} · {(parseInt(goal.target)||0).toLocaleString()} FCFA · {selected?.rate}/an</p>
            <Button onClick={() => nav('/dashboard')} className="bg-blue-500 hover:bg-blue-600">Retour au wallet</Button>
          </div>
        )}
      </div>
    </div>
  )
}
