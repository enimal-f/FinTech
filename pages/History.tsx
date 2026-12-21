import { useNavigate } from 'react-router'
import { ArrowLeft, ArrowDownLeft, ArrowUpRight, Filter } from 'lucide-react'

const transactions = [
  { id: 1, name: 'Transfert France — Marie D.', amount: -45000, date: '11 oct. 2026', time: '14:32', type: 'out', category: 'Transfert', status: 'Complété' },
  { id: 2, name: 'Dépôt Mobile Money', amount: 120000, date: '10 oct. 2026', time: '09:15', type: 'in', category: 'Dépôt', status: 'Complété' },
  { id: 3, name: 'Paiement SODECI', amount: -35000, date: '10 oct. 2026', time: '08:45', type: 'out', category: 'Facture', status: 'Complété' },
  { id: 4, name: 'Transfert USA — Kofi A.', amount: -28000, date: '09 oct. 2026', time: '16:20', type: 'out', category: 'Transfert', status: 'Complété' },
  { id: 5, name: 'Versement épargne', amount: -25000, date: '08 oct. 2026', time: '10:00', type: 'out', category: 'Épargne', status: 'Complété' },
  { id: 6, name: 'Prime assurance santé', amount: 150000, date: '05 oct. 2026', time: '11:30', type: 'in', category: 'Assurance', status: 'Complété' },
  { id: 7, name: 'Paiement marchand — Boulangerie', amount: -3500, date: '04 oct. 2026', time: '07:45', type: 'out', category: 'QR Pay', status: 'Complété' },
  { id: 8, name: 'Transfert Intra-Afrique — Lagos', amount: -65000, date: '01 oct. 2026', time: '13:10', type: 'out', category: 'Transfert', status: 'Complété' },
]

export default function History() {
  const nav = useNavigate()

  return (
    <div className="min-h-screen bg-slate-950 text-white">
      <div className="max-w-sm mx-auto px-6 py-6">
        <div className="flex items-center gap-3 mb-6">
          <button onClick={() => nav('/dashboard')}><ArrowLeft className="w-5 h-5 text-slate-400" /></button>
          <h1 className="text-lg font-bold">Historique</h1>
          <button className="ml-auto"><Filter className="w-5 h-5 text-slate-400" /></button>
        </div>

        <div className="space-y-3">
          {transactions.map(tx => (
            <div key={tx.id} className="flex items-center justify-between bg-slate-900 rounded-xl p-3">
              <div className="flex items-center gap-3">
                <div className={`w-9 h-9 rounded-full flex items-center justify-center ${tx.type === 'in' ? 'bg-green-500/20' : 'bg-red-500/20'}`}>
                  {tx.type === 'in' ? <ArrowDownLeft className="w-4 h-4 text-green-400" /> : <ArrowUpRight className="w-4 h-4 text-red-400" />}
                </div>
                <div>
                  <p className="text-sm font-medium">{tx.name}</p>
                  <p className="text-xs text-slate-500">{tx.date} · {tx.category}</p>
                </div>
              </div>
              <div className="text-right">
                <p className={`text-sm font-semibold ${tx.type === 'in' ? 'text-green-400' : 'text-white'}`}>
                  {tx.type === 'in' ? '+' : ''}{tx.amount.toLocaleString()}
                </p>
                <p className="text-xs text-slate-500">{tx.status}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
