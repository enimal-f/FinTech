import { useState } from 'react'
import { useNavigate } from 'react-router'
import { ArrowLeft, QrCode, ScanLine, CheckCircle, Store } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'

const merchants = [
  { id: 'm1', name: 'Boulangerie du Plateau', category: 'Alimentation' },
  { id: 'm2', name: 'Supermarché Prima', category: 'Grande surface' },
  { id: 'm3', name: 'Station Shell Vridi', category: 'Carburant' },
  { id: 'm4', name: 'Pharmacie de la Paix', category: 'Santé' },
]

export default function QRPay() {
  const [mode, setMode] = useState<'scan' | 'merchant' | 'amount' | 'done'>('scan')
  const [selected, setSelected] = useState<typeof merchants[0] | null>(null)
  const [amount, setAmount] = useState('')
  const nav = useNavigate()

  return (
    <div className="min-h-screen bg-slate-950 text-white">
      <div className="max-w-sm mx-auto px-6 py-6">
        <div className="flex items-center gap-3 mb-6">
          <button onClick={() => nav('/dashboard')}><ArrowLeft className="w-5 h-5 text-slate-400" /></button>
          <h1 className="text-lg font-bold">Paiement QR</h1>
        </div>

        {mode === 'scan' && (
          <div className="space-y-4">
            <div className="border-2 border-dashed border-slate-700 rounded-2xl p-12 text-center">
              <ScanLine className="w-16 h-16 text-slate-600 mx-auto mb-4" />
              <p className="text-sm text-slate-400">Scannez le QR code du marchand</p>
              <Button onClick={() => setMode('merchant')} className="mt-4 bg-blue-500 hover:bg-blue-600">
                <QrCode className="w-4 h-4 mr-2" /> Simuler scan
              </Button>
            </div>
            <p className="text-center text-xs text-slate-500">Ou sélectionnez un marchand</p>
            <div className="space-y-2">
              {merchants.map(m => (
                <button
                  key={m.id}
                  onClick={() => { setSelected(m); setMode('amount') }}
                  className="w-full flex items-center gap-3 bg-slate-900 border border-slate-800 rounded-xl p-3 hover:border-blue-500 transition text-left"
                >
                  <div className="w-9 h-9 bg-slate-800 rounded-lg flex items-center justify-center">
                    <Store className="w-4 h-4 text-slate-400" />
                  </div>
                  <div>
                    <p className="text-sm font-medium">{m.name}</p>
                    <p className="text-xs text-slate-500">{m.category}</p>
                  </div>
                </button>
              ))}
            </div>
          </div>
        )}

        {mode === 'merchant' && (
          <div className="space-y-4">
            <p className="text-sm text-slate-400">Marchands à proximité</p>
            {merchants.map(m => (
              <button
                key={m.id}
                onClick={() => { setSelected(m); setMode('amount') }}
                className="w-full flex items-center gap-3 bg-slate-900 border border-slate-800 rounded-xl p-3 hover:border-blue-500 transition text-left"
              >
                <div className="w-9 h-9 bg-slate-800 rounded-lg flex items-center justify-center">
                  <Store className="w-4 h-4 text-slate-400" />
                </div>
                <div>
                  <p className="text-sm font-medium">{m.name}</p>
                  <p className="text-xs text-slate-500">{m.category}</p>
                </div>
              </button>
            ))}
          </div>
        )}

        {mode === 'amount' && selected && (
          <div className="space-y-4">
            <div className="text-center py-4">
              <p className="text-sm text-slate-400">{selected.name}</p>
              <p className="text-xs text-slate-500">{selected.category}</p>
            </div>
            <div className="text-center">
              <Input
                value={amount}
                onChange={e => setAmount(e.target.value.replace(/\D/g, ''))}
                className="bg-transparent border-0 text-center text-4xl font-bold p-0 focus-visible:ring-0"
                placeholder="0"
              />
              <p className="text-sm text-slate-500">FCFA</p>
            </div>
            <Button onClick={() => setMode('done')} disabled={!amount} className="w-full bg-blue-500 hover:bg-blue-600">
              Payer
            </Button>
          </div>
        )}

        {mode === 'done' && (
          <div className="text-center py-12 space-y-4">
            <CheckCircle className="w-16 h-16 text-green-400 mx-auto" />
            <h2 className="text-xl font-bold">Paiement réussi !</h2>
            <p className="text-sm text-slate-400">{selected?.name} · {(parseInt(amount)||0).toLocaleString()} FCFA</p>
            <Button onClick={() => nav('/dashboard')} className="bg-blue-500 hover:bg-blue-600">Retour</Button>
          </div>
        )}
      </div>
    </div>
  )
}
