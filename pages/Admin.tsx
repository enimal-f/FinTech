import { useState } from 'react'
import { Link } from 'react-router'
import {
  LayoutDashboard, ArrowLeftRight, AlertTriangle, Settings,
  TrendingUp, Globe, Shield
} from 'lucide-react'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Progress } from '@/components/ui/progress'

const txns = [
  { id: 'FTCI-001', user: 'Kouassi J.', type: 'Transfert FR', amount: 45000, status: 'completed', risk: 'low' },
  { id: 'FTCI-002', user: 'Yao A.', type: 'Transfert US', amount: 120000, status: 'completed', risk: 'low' },
  { id: 'FTCI-003', user: 'Koné M.', type: 'Transfert IA', amount: 65000, status: 'pending', risk: 'medium' },
  { id: 'FTCI-004', user: 'Bamba S.', type: 'Transfert FR', amount: 850000, status: 'flagged', risk: 'high' },
  { id: 'FTCI-005', user: 'Diallo K.', type: 'Paiement QR', amount: 3500, status: 'completed', risk: 'low' },
]

const corridors = [
  { name: 'France', vol: 45, tx: 1240, status: 'active' },
  { name: 'USA', vol: 28, tx: 890, status: 'active' },
  { name: 'Intra-Afrique', vol: 18, tx: 1560, status: 'active' },
  { name: 'Canada', vol: 5, tx: 120, status: 'pending' },
  { name: 'UK/UE', vol: 4, tx: 95, status: 'pending' },
]

export default function Admin() {
  const [tab, setTab] = useState<'dashboard' | 'transactions' | 'compliance' | 'settings'>('dashboard')

  return (
    <div className="min-h-screen bg-slate-950 text-white">
      {/* Top bar */}
      <div className="bg-slate-900 border-b border-slate-800 px-6 py-4">
        <div className="max-w-5xl mx-auto flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 bg-blue-500/20 rounded-lg flex items-center justify-center">
              <Shield className="w-4 h-4 text-blue-400" />
            </div>
            <div>
              <h1 className="font-bold text-sm">FINTECH-CI Back-Office</h1>
              <p className="text-xs text-slate-500">Prototype Admin · Oct 2026</p>
            </div>
          </div>
          <Link to="/">
            <Button variant="outline" size="sm" className="border-slate-600 text-slate-300">App Client</Button>
          </Link>
        </div>
      </div>

      <div className="max-w-5xl mx-auto px-6 py-6">
        {/* Tabs */}
        <div className="flex gap-2 mb-6">
          {[
            { id: 'dashboard', label: 'Tableau de bord', icon: LayoutDashboard },
            { id: 'transactions', label: 'Transactions', icon: ArrowLeftRight },
            { id: 'compliance', label: 'Conformité', icon: AlertTriangle },
            { id: 'settings', label: 'Paramètres', icon: Settings },
          ].map(t => (
            <button
              key={t.id}
              onClick={() => setTab(t.id as any)}
              className={`flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-medium transition ${
                tab === t.id ? 'bg-blue-500 text-white' : 'bg-slate-900 text-slate-400 hover:bg-slate-800'
              }`}
            >
              <t.icon className="w-4 h-4" /> {t.label}
            </button>
          ))}
        </div>

        {tab === 'dashboard' && (
          <div className="space-y-6">
            {/* KPIs */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              <Card className="bg-slate-900 border-slate-800">
                <CardContent className="p-4">
                  <p className="text-xs text-slate-500">Volume aujourd'hui</p>
                  <p className="text-xl font-bold">2,4 M FCFA</p>
                  <p className="text-xs text-green-400 flex items-center gap-1"><TrendingUp className="w-3 h-3" /> +12 %</p>
                </CardContent>
              </Card>
              <Card className="bg-slate-900 border-slate-800">
                <CardContent className="p-4">
                  <p className="text-xs text-slate-500">Transactions</p>
                  <p className="text-xl font-bold">156</p>
                  <p className="text-xs text-slate-500">+8 vs hier</p>
                </CardContent>
              </Card>
              <Card className="bg-slate-900 border-slate-800">
                <CardContent className="p-4">
                  <p className="text-xs text-slate-500">Clients actifs</p>
                  <p className="text-xl font-bold">1 247</p>
                  <p className="text-xs text-green-400">+34 ce mois</p>
                </CardContent>
              </Card>
              <Card className="bg-slate-900 border-slate-800">
                <CardContent className="p-4">
                  <p className="text-xs text-slate-500">Alertes AML</p>
                  <p className="text-xl font-bold text-yellow-400">3</p>
                  <p className="text-xs text-slate-500">À examiner</p>
                </CardContent>
              </Card>
            </div>

            {/* Corridors */}
            <Card className="bg-slate-900 border-slate-800">
              <CardHeader><CardTitle className="text-sm">Corridors — Volume (%)</CardTitle></CardHeader>
              <CardContent className="space-y-3">
                {corridors.map(c => (
                  <div key={c.name}>
                    <div className="flex justify-between text-sm mb-1">
                      <span className="flex items-center gap-2">
                        <Globe className="w-3 h-3 text-slate-500" /> {c.name}
                        <span className={`text-xs px-2 py-0.5 rounded-full ${c.status === 'active' ? 'bg-green-500/20 text-green-400' : 'bg-yellow-500/20 text-yellow-400'}`}>
                          {c.status}
                        </span>
                      </span>
                      <span className="text-slate-400">{c.vol}% · {c.tx} tx</span>
                    </div>
                    <Progress value={c.vol * 2} className="h-2" />
                  </div>
                ))}
              </CardContent>
            </Card>
          </div>
        )}

        {tab === 'transactions' && (
          <div className="space-y-4">
            <div className="flex gap-2">
              <Button size="sm" className="bg-blue-500">Toutes</Button>
              <Button size="sm" variant="outline" className="border-slate-700 text-slate-300">Complétées</Button>
              <Button size="sm" variant="outline" className="border-slate-700 text-slate-300">En attente</Button>
              <Button size="sm" variant="outline" className="border-slate-700 text-yellow-400">Signalées</Button>
            </div>
            <div className="bg-slate-900 rounded-xl overflow-hidden">
              <table className="w-full text-sm">
                <thead>
                  <tr className="border-b border-slate-800">
                    <th className="text-left p-3 text-slate-500 font-medium">ID</th>
                    <th className="text-left p-3 text-slate-500 font-medium">Client</th>
                    <th className="text-left p-3 text-slate-500 font-medium">Type</th>
                    <th className="text-right p-3 text-slate-500 font-medium">Montant</th>
                    <th className="text-left p-3 text-slate-500 font-medium">Statut</th>
                    <th className="text-left p-3 text-slate-500 font-medium">Risque</th>
                  </tr>
                </thead>
                <tbody>
                  {txns.map(tx => (
                    <tr key={tx.id} className="border-b border-slate-800/50 hover:bg-slate-800/50">
                      <td className="p-3 font-mono text-xs">{tx.id}</td>
                      <td className="p-3">{tx.user}</td>
                      <td className="p-3 text-slate-400">{tx.type}</td>
                      <td className="p-3 text-right">{tx.amount.toLocaleString()}</td>
                      <td className="p-3">
                        <span className={`text-xs px-2 py-0.5 rounded-full ${
                          tx.status === 'completed' ? 'bg-green-500/20 text-green-400' :
                          tx.status === 'flagged' ? 'bg-red-500/20 text-red-400' :
                          'bg-yellow-500/20 text-yellow-400'
                        }`}>{tx.status}</span>
                      </td>
                      <td className="p-3">
                        <span className={`text-xs ${tx.risk === 'high' ? 'text-red-400' : tx.risk === 'medium' ? 'text-yellow-400' : 'text-green-400'}`}>
                          {tx.risk}
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {tab === 'compliance' && (
          <div className="space-y-4">
            <Card className="bg-slate-900 border-slate-800">
              <CardHeader><CardTitle className="text-sm text-yellow-400 flex items-center gap-2"><AlertTriangle className="w-4 h-4" /> Alertes AML (3)</CardTitle></CardHeader>
              <CardContent className="space-y-3">
                <div className="bg-red-500/10 border border-red-500/30 rounded-lg p-3">
                  <div className="flex justify-between">
                    <span className="text-sm font-medium">FTCI-004 — Bamba S.</span>
                    <span className="text-xs text-red-400">HIGH</span>
                  </div>
                  <p className="text-xs text-slate-400 mt-1">Montant 850 K FCFA dépasse le plafond KYC niveau 2. Transaction bloquée en attente de documents.</p>
                </div>
                <div className="bg-yellow-500/10 border border-yellow-500/30 rounded-lg p-3">
                  <div className="flex justify-between">
                    <span className="text-sm font-medium">Pattern smurfing détecté</span>
                    <span className="text-xs text-yellow-400">MEDIUM</span>
                  </div>
                  <p className="text-xs text-slate-400 mt-1">3 transactions de 499 000 FCFA sur 4h par le même client — possible structuration.</p>
                </div>
                <div className="bg-yellow-500/10 border border-yellow-500/30 rounded-lg p-3">
                  <div className="flex justify-between">
                    <span className="text-sm font-medium">Corridor UK — nouveau bénéficiaire</span>
                    <span className="text-xs text-yellow-400">MEDIUM</span>
                  </div>
                  <p className="text-xs text-slate-400 mt-1">Bénéficiaire non enregistré auparavant, montant élevé (450 K). Vérification requise.</p>
                </div>
              </CardContent>
            </Card>

            <Card className="bg-slate-900 border-slate-800">
              <CardHeader><CardTitle className="text-sm">KYC — Répartition clients</CardTitle></CardHeader>
              <CardContent>
                <div className="space-y-2">
                  <div className="flex justify-between text-sm"><span>Niveau 1 (téléphone + ID)</span><span>680 (55 %)</span></div>
                  <Progress value={55} className="h-2" />
                  <div className="flex justify-between text-sm"><span>Niveau 2 (+ selfie + adresse)</span><span>480 (38 %)</span></div>
                  <Progress value={38} className="h-2" />
                  <div className="flex justify-between text-sm"><span>Niveau 3 (+ justificatifs)</span><span>87 (7 %)</span></div>
                  <Progress value={7} className="h-2" />
                </div>
              </CardContent>
            </Card>
          </div>
        )}

        {tab === 'settings' && (
          <div className="space-y-4">
            <Card className="bg-slate-900 border-slate-800">
              <CardHeader><CardTitle className="text-sm">Paramètres corridor</CardTitle></CardHeader>
              <CardContent className="space-y-3">
                {corridors.map(c => (
                  <div key={c.name} className="flex items-center justify-between py-2">
                    <div className="flex items-center gap-2">
                      <Globe className="w-4 h-4 text-slate-500" />
                      <span className="text-sm">{c.name}</span>
                    </div>
                    <div className="flex items-center gap-3">
                      <span className={`text-xs ${c.status === 'active' ? 'text-green-400' : 'text-yellow-400'}`}>{c.status}</span>
                      <Button size="sm" variant="outline" className="border-slate-700 text-slate-300 h-7 text-xs">
                        {c.status === 'active' ? 'Désactiver' : 'Activer'}
                      </Button>
                    </div>
                  </div>
                ))}
              </CardContent>
            </Card>

            <Card className="bg-slate-900 border-slate-800">
              <CardHeader><CardTitle className="text-sm">Frais & Commissions</CardTitle></CardHeader>
              <CardContent className="space-y-2">
                <div className="flex justify-between text-sm"><span>France (SEPA)</span><span className="text-blue-400">2,5 %</span></div>
                <div className="flex justify-between text-sm"><span>USA (ACH)</span><span className="text-blue-400">3,0 %</span></div>
                <div className="flex justify-between text-sm"><span>Canada (Interac)</span><span className="text-blue-400">2,8 %</span></div>
                <div className="flex justify-between text-sm"><span>Intra-Afrique (PI-SPI)</span><span className="text-blue-400">1,5 %</span></div>
                <div className="flex justify-between text-sm"><span>UK/UE (Faster)</span><span className="text-blue-400">2,5 %</span></div>
              </CardContent>
            </Card>
          </div>
        )}
      </div>
    </div>
  )
}
