import { useNavigate } from 'react-router'
import { ArrowLeft, User, Bell, Shield, HelpCircle, LogOut, ChevronRight, CheckCircle } from 'lucide-react'
import { useAuth } from '@/hooks/useAuth'

export default function Profile() {
  const nav = useNavigate()
  const { user, logout } = useAuth()

  const menuItems = [
    { icon: User, label: 'Informations personnelles', value: 'KYC Niveau ' + (user?.kycLevel || 1) },
    { icon: Bell, label: 'Notifications', value: 'Activées' },
    { icon: Shield, label: 'Sécurité', value: '2FA actif' },
    { icon: HelpCircle, label: 'Aide & Support', value: '' },
  ]

  return (
    <div className="min-h-screen bg-slate-950 text-white">
      <div className="max-w-sm mx-auto px-6 py-6">
        <div className="flex items-center gap-3 mb-6">
          <button onClick={() => nav('/dashboard')}><ArrowLeft className="w-5 h-5 text-slate-400" /></button>
          <h1 className="text-lg font-bold">Profil</h1>
        </div>

        {/* Profile header */}
        <div className="text-center mb-6">
          <div className="w-20 h-20 bg-blue-500/20 rounded-full flex items-center justify-center mx-auto mb-3">
            <User className="w-10 h-10 text-blue-400" />
          </div>
          <h2 className="text-xl font-bold">{user?.name}</h2>
          <p className="text-sm text-slate-400">{user?.phone}</p>
          <div className="flex items-center justify-center gap-1 mt-2">
            <CheckCircle className="w-4 h-4 text-green-400" />
            <span className="text-xs text-green-400">Compte vérifié</span>
          </div>
        </div>

        {/* Limits */}
        <div className="bg-slate-900 rounded-xl p-4 mb-6">
          <h3 className="text-sm font-semibold mb-3">Plafonds de transaction</h3>
          <div className="space-y-2">
            <div className="flex justify-between text-sm">
              <span className="text-slate-400">Envoi par transaction</span>
              <span>500 000 FCFA</span>
            </div>
            <div className="flex justify-between text-sm">
              <span className="text-slate-400">Envoi mensuel</span>
              <span>5 000 000 FCFA</span>
            </div>
            <div className="flex justify-between text-sm">
              <span className="text-slate-400">Solde wallet max</span>
              <span>2 000 000 FCFA</span>
            </div>
          </div>
          <p className="text-xs text-blue-400 mt-3">Passer KYC Niveau 3 pour augmenter les plafonds</p>
        </div>

        {/* Menu */}
        <div className="space-y-2">
          {menuItems.map((item, i) => (
            <button key={i} className="w-full flex items-center gap-3 bg-slate-900 rounded-xl p-4 hover:bg-slate-800 transition text-left">
              <item.icon className="w-5 h-5 text-slate-400" />
              <span className="flex-1 text-sm">{item.label}</span>
              {item.value && <span className="text-xs text-slate-500">{item.value}</span>}
              <ChevronRight className="w-4 h-4 text-slate-600" />
            </button>
          ))}
        </div>

        <button
          onClick={() => { logout(); nav('/') }}
          className="w-full flex items-center gap-3 bg-red-500/10 rounded-xl p-4 mt-6 text-red-400 hover:bg-red-500/20 transition"
        >
          <LogOut className="w-5 h-5" />
          <span className="text-sm font-medium">Déconnexion</span>
        </button>
      </div>
    </div>
  )
}
