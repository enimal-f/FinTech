import { Link } from 'react-router'
import { Send, Receipt, PiggyBank, Shield, QrCode, History, Settings, Eye, EyeOff, TrendingUp, ArrowUpRight, ArrowDownLeft, Briefcase, Scale } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Card, CardContent } from '@/components/ui/card'
import { useAuth } from '@/hooks/useAuth'
import { useState } from 'react'

export default function Dashboard() {
  const { user } = useAuth()
  const [showBalance, setShowBalance] = useState(true)

  const actions = [
    { icon: Send, label: 'Transférer', to: '/transfer', color: 'bg-blue-500/20 text-blue-400' },
    { icon: Receipt, label: 'Factures', to: '/bills', color: 'bg-purple-500/20 text-purple-400' },
    { icon: PiggyBank, label: 'Épargne', to: '/savings', color: 'bg-green-500/20 text-green-400' },
    { icon: Shield, label: 'Assurance', to: '/insurance', color: 'bg-red-500/20 text-red-400' },
    { icon: QrCode, label: 'QR Pay', to: '/qrpay', color: 'bg-orange-500/20 text-orange-400' },
    { icon: History, label: 'Historique', to: '/history', color: 'bg-slate-500/20 text-slate-400' },
    { icon: Briefcase, label: 'Business', to: '/business', color: 'bg-blue-500/20 text-blue-400' },
    { icon: Scale, label: 'vs Djamo', to: '/compare', color: 'bg-purple-500/20 text-purple-400' },
  ]

  const recentTx = [
    { name: 'Transfert France', amount: -45000, date: 'Aujourd\'hui', type: 'out' },
    { name: 'Dépôt Mobile Money', amount: 120000, date: 'Hier', type: 'in' },
    { name: 'Paiement SODECI', amount: -35000, date: 'Hier', type: 'out' },
    { name: 'Transfert USA', amount: -28000, date: '12 oct.', type: 'out' },
  ]

  return (
    <div className="min-h-screen bg-slate-950 text-white pb-20">
      {/* Header */}
      <div className="bg-slate-900 px-6 pt-8 pb-6">
        <div className="max-w-sm mx-auto">
          <div className="flex items-center justify-between mb-4">
            <div>
              <p className="text-xs text-slate-400">Bonjour,</p>
              <p className="font-semibold">{user?.name || 'Utilisateur'}</p>
            </div>
            <Link to="/profile">
              <div className="w-10 h-10 bg-blue-500/20 rounded-full flex items-center justify-center">
                <Settings className="w-5 h-5 text-blue-400" />
              </div>
            </Link>
          </div>

          {/* Balance Card */}
          <Card className="bg-blue-600 border-0">
            <CardContent className="p-5">
              <div className="flex items-center justify-between mb-2">
                <p className="text-blue-100 text-sm">Solde disponible</p>
                <button onClick={() => setShowBalance(!showBalance)}>
                  {showBalance ? <EyeOff className="w-4 h-4 text-blue-200" /> : <Eye className="w-4 h-4 text-blue-200" />}
                </button>
              </div>
              <p className="text-3xl font-bold text-white">
                {showBalance ? `${user?.balance.toLocaleString()} FCFA` : '••••••'}
              </p>
              <div className="flex gap-4 mt-4">
                <div className="flex items-center gap-1 text-xs text-blue-100">
                  <ArrowDownLeft className="w-3 h-3" /> +125 000 ce mois
                </div>
                <div className="flex items-center gap-1 text-xs text-blue-100">
                  <ArrowUpRight className="w-3 h-3" /> -89 000 ce mois
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>

      {/* Quick Actions */}
      <div className="max-w-sm mx-auto px-6 py-6">
        <div className="grid grid-cols-3 gap-3">
          {actions.map((a, i) => (
            <Link key={i} to={a.to}>
              <div className="flex flex-col items-center gap-2 p-3 rounded-xl hover:bg-slate-900 transition">
                <div className={`w-12 h-12 ${a.color} rounded-xl flex items-center justify-center`}>
                  <a.icon className="w-5 h-5" />
                </div>
                <span className="text-xs text-slate-300">{a.label}</span>
              </div>
            </Link>
          ))}
        </div>
      </div>

      {/* Recent Transactions */}
      <div className="max-w-sm mx-auto px-6">
        <div className="flex items-center justify-between mb-3">
          <h3 className="font-semibold text-sm">Transactions récentes</h3>
          <Link to="/history" className="text-xs text-blue-400">Voir tout</Link>
        </div>
        <div className="space-y-2">
          {recentTx.map((tx, i) => (
            <div key={i} className="flex items-center justify-between bg-slate-900 rounded-lg p-3">
              <div className="flex items-center gap-3">
                <div className={`w-9 h-9 rounded-full flex items-center justify-center ${tx.type === 'in' ? 'bg-green-500/20' : 'bg-red-500/20'}`}>
                  {tx.type === 'in' ? <ArrowDownLeft className="w-4 h-4 text-green-400" /> : <ArrowUpRight className="w-4 h-4 text-red-400" />}
                </div>
                <div>
                  <p className="text-sm font-medium">{tx.name}</p>
                  <p className="text-xs text-slate-500">{tx.date}</p>
                </div>
              </div>
              <p className={`text-sm font-semibold ${tx.type === 'in' ? 'text-green-400' : 'text-white'}`}>
                {tx.type === 'in' ? '+' : ''}{tx.amount.toLocaleString()}
              </p>
            </div>
          ))}
        </div>
      </div>

      {/* Promo */}
      <div className="max-w-sm mx-auto px-6 mt-6">
        <Card className="bg-slate-900 border-slate-800">
          <CardContent className="p-4 flex items-center gap-3">
            <TrendingUp className="w-8 h-8 text-green-400 shrink-0" />
            <div>
              <p className="text-sm font-medium">Épargne à 5,5 % / an</p>
              <p className="text-xs text-slate-400">Versement automatique depuis votre wallet</p>
            </div>
            <Link to="/savings" className="ml-auto">
              <Button size="sm" className="bg-green-500 hover:bg-green-600 text-white">Voir</Button>
            </Link>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
