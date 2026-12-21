import { useState } from 'react'
import { useNavigate } from 'react-router'
import { ArrowLeft, Globe, Send, CheckCircle, ChevronRight } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'

const corridors = [
  { code: 'FR', name: 'France', flag: '🇫🇷', method: 'SEPA Instant', fee: '2,5 %', delay: 'Instantané', rate: '1 EUR = 655,96 XOF' },
  { code: 'US', name: 'USA', flag: '🇺🇸', method: 'ACH / Carte', fee: '3,0 %', delay: '1–2 jours', rate: '1 USD = 562 XOF' },
  { code: 'CA', name: 'Canada', flag: '🇨🇦', method: 'Interac', fee: '2,8 %', delay: 'Instantané', rate: '1 CAD = 410 XOF' },
  { code: 'IA', name: 'Intra-Afrique', flag: '🌍', method: 'PI-SPI / MM', fee: '1,5 %', delay: 'Instantané', rate: 'XOF direct' },
  { code: 'UK', name: 'UK / UE', flag: '🇬🇧', method: 'Faster Payments', fee: '2,5 %', delay: 'Instantané', rate: '1 GBP = 765 XOF' },
]

export default function Transfer() {
  const [step, setStep] = useState<'corridor' | 'recipient' | 'amount' | 'confirm' | 'done'>('corridor')
  const [selected, setSelected] = useState<typeof corridors[0] | null>(null)
  const [amount, setAmount] = useState('')
  const [recipient, setRecipient] = useState({ name: '', phone: '', country: '' })
  const nav = useNavigate()

  const amt = parseInt(amount) || 0
  const fee = selected ? Math.round(amt * parseFloat(selected.fee) / 100) : 0
  const total = amt + fee
  const receive = selected ? Math.round(amt / (selected.code === 'FR' ? 655.96 : selected.code === 'US' ? 562 : 1)) : amt

  return (
    <div className="min-h-screen bg-slate-950 text-white">
      <div className="max-w-sm mx-auto px-6 py-6">
        {/* Header */}
        <div className="flex items-center gap-3 mb-6">
          <button onClick={() => step === 'corridor' ? nav('/dashboard') : setStep('corridor')}>
            <ArrowLeft className="w-5 h-5 text-slate-400" />
          </button>
          <h1 className="text-lg font-bold">Transfert d'argent</h1>
        </div>

        {/* Step indicator */}
        <div className="flex gap-1 mb-6">
          {['corridor', 'recipient', 'amount', 'confirm'].map((s, i) => (
            <div key={s} className={`h-1 flex-1 rounded-full ${
              ['corridor', 'recipient', 'amount', 'confirm'].indexOf(step) >= i ? 'bg-blue-500' : 'bg-slate-800'
            }`} />
          ))}
        </div>

        {step === 'corridor' && (
          <div className="space-y-3">
            <p className="text-sm text-slate-400 mb-3">Sélectionnez un corridor</p>
            {corridors.map(c => (
              <button
                key={c.code}
                onClick={() => { setSelected(c); setStep('recipient') }}
                className="w-full flex items-center gap-3 bg-slate-900 border border-slate-800 rounded-xl p-4 hover:border-blue-500 transition text-left"
              >
                <span className="text-2xl">{c.flag}</span>
                <div className="flex-1">
                  <p className="font-medium">{c.name}</p>
                  <p className="text-xs text-slate-500">{c.method} · {c.delay}</p>
                </div>
                <div className="text-right">
                  <p className="text-sm font-semibold text-blue-400">{c.fee}</p>
                  <p className="text-xs text-slate-500">frais</p>
                </div>
                <ChevronRight className="w-4 h-4 text-slate-600" />
              </button>
            ))}
          </div>
        )}

        {step === 'recipient' && (
          <div className="space-y-4">
            <div className="flex items-center gap-2 text-sm text-blue-400 mb-2">
              <Globe className="w-4 h-4" /> {selected?.flag} {selected?.name}
            </div>
            <div>
              <label className="text-xs text-slate-400 block mb-1">Nom du bénéficiaire</label>
              <Input className="bg-slate-900 border-slate-700 text-white" placeholder="Prénom Nom"
                value={recipient.name} onChange={e => setRecipient({...recipient, name: e.target.value})} />
            </div>
            <div>
              <label className="text-xs text-slate-400 block mb-1">Téléphone / IBAN / Compte</label>
              <Input className="bg-slate-900 border-slate-700 text-white" placeholder={selected?.code === 'FR' ? 'FRXX XXXX...' : '+XXX...'}
                value={recipient.phone} onChange={e => setRecipient({...recipient, phone: e.target.value})} />
            </div>
            <div>
              <label className="text-xs text-slate-400 block mb-1">Pays de résidence</label>
              <Input className="bg-slate-900 border-slate-700 text-white" placeholder="France"
                value={recipient.country} onChange={e => setRecipient({...recipient, country: e.target.value})} />
            </div>
            <Button onClick={() => setStep('amount')} className="w-full bg-blue-500 hover:bg-blue-600">Continuer</Button>
          </div>
        )}

        {step === 'amount' && (
          <div className="space-y-4">
            <div className="text-center py-6">
              <p className="text-xs text-slate-400 mb-2">Montant à envoyer</p>
              <div className="text-4xl font-bold text-white">
                <Input
                  value={amount}
                  onChange={e => setAmount(e.target.value.replace(/\D/g, ''))}
                  className="bg-transparent border-0 text-center text-4xl font-bold p-0 focus-visible:ring-0"
                  placeholder="0"
                />
              </div>
              <p className="text-sm text-slate-500">FCFA</p>
            </div>
            <div className="bg-slate-900 rounded-xl p-4 space-y-2">
              <div className="flex justify-between text-sm">
                <span className="text-slate-400">Frais ({selected?.fee})</span>
                <span>{fee.toLocaleString()} FCFA</span>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-slate-400">Total débité</span>
                <span className="font-semibold">{total.toLocaleString()} FCFA</span>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-slate-400">Reçu par le bénéficiaire</span>
                <span className="text-green-400 font-semibold">{receive.toLocaleString()} {selected?.code === 'FR' ? 'EUR' : selected?.code === 'US' ? 'USD' : 'FCFA'}</span>
              </div>
              <div className="flex justify-between text-xs text-slate-500 pt-2 border-t border-slate-800">
                <span>Taux</span>
                <span>{selected?.rate}</span>
              </div>
            </div>
            <Button onClick={() => setStep('confirm')} disabled={amt < 1000} className="w-full bg-blue-500 hover:bg-blue-600">
              Continuer
            </Button>
          </div>
        )}

        {step === 'confirm' && (
          <div className="space-y-4">
            <div className="bg-slate-900 rounded-xl p-4 space-y-3">
              <div className="flex justify-between text-sm">
                <span className="text-slate-400">Bénéficiaire</span>
                <span>{recipient.name}</span>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-slate-400">Corridor</span>
                <span>{selected?.flag} {selected?.name}</span>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-slate-400">Montant envoyé</span>
                <span>{amt.toLocaleString()} FCFA</span>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-slate-400">Frais</span>
                <span>{fee.toLocaleString()} FCFA</span>
              </div>
              <div className="flex justify-between text-sm font-semibold border-t border-slate-800 pt-2">
                <span>Total</span>
                <span>{total.toLocaleString()} FCFA</span>
              </div>
            </div>
            <Button onClick={() => setStep('done')} className="w-full bg-blue-500 hover:bg-blue-600">
              <Send className="w-4 h-4 mr-2" /> Confirmer le transfert
            </Button>
          </div>
        )}

        {step === 'done' && (
          <div className="text-center py-12 space-y-4">
            <CheckCircle className="w-16 h-16 text-green-400 mx-auto" />
            <h2 className="text-xl font-bold">Transfert envoyé !</h2>
            <p className="text-sm text-slate-400">
              {amt.toLocaleString()} FCFA envoyés à {recipient.name}<br/>
              via {selected?.name} · {selected?.delay}
            </p>
            <div className="bg-slate-900 rounded-xl p-3 mx-auto max-w-xs">
              <p className="text-xs text-slate-500">Référence</p>
              <p className="font-mono text-sm">FTCI-2026-10-{Math.random().toString(36).slice(2,10).toUpperCase()}</p>
            </div>
            <Button onClick={() => nav('/dashboard')} className="bg-blue-500 hover:bg-blue-600">Retour au wallet</Button>
          </div>
        )}
      </div>
    </div>
  )
}
