import { Link } from 'react-router'
import { ArrowLeft, Globe, Shield, TrendingUp, Briefcase, Landmark, ArrowRightLeft } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Card, CardContent } from '@/components/ui/card'
import { useState } from 'react'

export default function Business() {
  const [step, setStep] = useState<'landing' | 'onboarding' | 'payment' | 'fx'>('landing')

  if (step === 'landing') {
    return (
      <div className="min-h-screen bg-slate-950 text-white pb-20">
        {/* Header */}
        <div className="bg-slate-900 px-6 pt-8 pb-6">
          <div className="max-w-sm mx-auto">
            <Link to="/dashboard" className="flex items-center gap-2 text-slate-400 mb-4">
              <ArrowLeft className="w-4 h-4" />
              <span className="text-sm">Retour</span>
            </Link>
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 bg-blue-500/20 rounded-xl flex items-center justify-center">
                <Briefcase className="w-6 h-6 text-blue-400" />
              </div>
              <div>
                <h1 className="text-xl font-bold">FINTECH-CI Business</h1>
                <p className="text-sm text-slate-400">Paiements professionnels transfrontaliers</p>
              </div>
            </div>
          </div>
        </div>

        {/* Value Props */}
        <div className="max-w-sm mx-auto px-6 py-6">
          <div className="space-y-3">
            <Card className="bg-slate-900 border-slate-800">
              <CardContent className="p-4">
                <div className="flex items-start gap-3">
                  <Globe className="w-5 h-5 text-blue-400 shrink-0 mt-0.5" />
                  <div>
                    <p className="text-sm font-medium">Règlement fournisseurs</p>
                    <p className="text-xs text-slate-500 mt-1">Payez vos fournisseurs en Chine, Inde, Europe, USA — SWIFT, SEPA, ACH</p>
                  </div>
                </div>
              </CardContent>
            </Card>
            <Card className="bg-slate-900 border-slate-800">
              <CardContent className="p-4">
                <div className="flex items-start gap-3">
                  <ArrowRightLeft className="w-5 h-5 text-green-400 shrink-0 mt-0.5" />
                  <div>
                    <p className="text-sm font-medium">Rapatriement de dividendes</p>
                    <p className="text-xs text-slate-500 mt-1">Transférez vos bénéfices vers votre holding — conformité DGI/BCEAO intégrée</p>
                  </div>
                </div>
              </CardContent>
            </Card>
            <Card className="bg-slate-900 border-slate-800">
              <CardContent className="p-4">
                <div className="flex items-start gap-3">
                  <TrendingUp className="w-5 h-5 text-purple-400 shrink-0 mt-0.5" />
                  <div>
                    <p className="text-sm font-medium">Hedging de change</p>
                    <p className="text-xs text-slate-500 mt-1">Verrouillez votre taux à 48h — forwards 30/60/90 jours</p>
                  </div>
                </div>
              </CardContent>
            </Card>
            <Card className="bg-slate-900 border-slate-800">
              <CardContent className="p-4">
                <div className="flex items-start gap-3">
                  <Landmark className="w-5 h-5 text-orange-400 shrink-0 mt-0.5" />
                  <div>
                    <p className="text-sm font-medium">API ERP</p>
                    <p className="text-xs text-slate-500 mt-1">Intégration SAGE, QuickBooks, SAP Business One — reconciliation auto</p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>

          <Button onClick={() => setStep('onboarding')} className="w-full mt-6 bg-blue-500 hover:bg-blue-600 text-white">
            Créer un compte Business
          </Button>
          <p className="text-center text-xs text-slate-500 mt-3">
            KYC niveau 2 requis : registre commerce, RCCM, comptes bancaires
          </p>
        </div>
      </div>
    )
  }

  if (step === 'onboarding') {
    return (
      <div className="min-h-screen bg-slate-950 text-white pb-20">
        <div className="bg-slate-900 px-6 pt-8 pb-6">
          <div className="max-w-sm mx-auto">
            <button onClick={() => setStep('landing')} className="flex items-center gap-2 text-slate-400 mb-4">
              <ArrowLeft className="w-4 h-4" />
              <span className="text-sm">Retour</span>
            </button>
            <h1 className="text-xl font-bold">Onboarding Business</h1>
            <p className="text-sm text-slate-400">Étape 1 sur 3 — Informations entreprise</p>
          </div>
        </div>
        <div className="max-w-sm mx-auto px-6 py-6 space-y-4">
          <div className="space-y-2">
            <label className="text-sm text-slate-400">Dénomination sociale</label>
            <input className="w-full bg-slate-900 border border-slate-700 rounded-lg px-4 py-3 text-sm text-white" placeholder="SARL / SA / SAS" />
          </div>
          <div className="space-y-2">
            <label className="text-sm text-slate-400">RCCM / Numéro registre</label>
            <input className="w-full bg-slate-900 border border-slate-700 rounded-lg px-4 py-3 text-sm text-white" placeholder="CI-ABJ-20XX-B-XXXXX" />
          </div>
          <div className="space-y-2">
            <label className="text-sm text-slate-400">Secteur d'activité</label>
            <select className="w-full bg-slate-900 border border-slate-700 rounded-lg px-4 py-3 text-sm text-white">
              <option>Import / Export</option>
              <option>Commerce général</option>
              <option>Services</option>
              <option>Industrie</option>
              <option>Agro-industrie</option>
            </select>
          </div>
          <div className="space-y-2">
            <label className="text-sm text-slate-400">Chiffre d'affaires annuel estimé</label>
            <select className="w-full bg-slate-900 border border-slate-700 rounded-lg px-4 py-3 text-sm text-white">
              <option>&lt; 50 M XOF</option>
              <option>50 — 200 M XOF</option>
              <option>200 M — 1 Mrd XOF</option>
              <option>&gt; 1 Mrd XOF</option>
            </select>
          </div>
          <Button onClick={() => setStep('payment')} className="w-full mt-4 bg-blue-500 hover:bg-blue-600 text-white">
            Continuer
          </Button>
        </div>
      </div>
    )
  }

  if (step === 'payment') {
    return (
      <div className="min-h-screen bg-slate-950 text-white pb-20">
        <div className="bg-slate-900 px-6 pt-8 pb-6">
          <div className="max-w-sm mx-auto">
            <button onClick={() => setStep('onboarding')} className="flex items-center gap-2 text-slate-400 mb-4">
              <ArrowLeft className="w-4 h-4" />
              <span className="text-sm">Retour</span>
            </button>
            <h1 className="text-xl font-bold">Nouveau paiement</h1>
            <p className="text-sm text-slate-400">Règlement fournisseur international</p>
          </div>
        </div>
        <div className="max-w-sm mx-auto px-6 py-6 space-y-4">
          <div className="space-y-2">
            <label className="text-sm text-slate-400">Pays destinataire</label>
            <select className="w-full bg-slate-900 border border-slate-700 rounded-lg px-4 py-3 text-sm text-white">
              <option>Chine</option>
              <option>Inde</option>
              <option>France</option>
              <option>Émirats arabes unis</option>
              <option>Turquie</option>
              <option>USA</option>
            </select>
          </div>
          <div className="space-y-2">
            <label className="text-sm text-slate-400">Devise</label>
            <select className="w-full bg-slate-900 border border-slate-700 rounded-lg px-4 py-3 text-sm text-white">
              <option>USD — Dollar américain</option>
              <option>EUR — Euro</option>
              <option>CNY — Yuan</option>
              <option>GBP — Livre sterling</option>
            </select>
          </div>
          <div className="space-y-2">
            <label className="text-sm text-slate-400">Montant</label>
            <input className="w-full bg-slate-900 border border-slate-700 rounded-lg px-4 py-3 text-sm text-white" placeholder="10 000" />
          </div>
          <div className="space-y-2">
            <label className="text-sm text-slate-400">Type de transaction</label>
            <select className="w-full bg-slate-900 border border-slate-700 rounded-lg px-4 py-3 text-sm text-white">
              <option>Règlement fournisseur (import)</option>
              <option>Rapatriement dividendes</option>
              <option>Paiement service</option>
              <option>Remboursement prêt</option>
            </select>
          </div>
          <div className="bg-slate-900 border border-slate-800 rounded-lg p-4 mt-4">
            <div className="flex items-center justify-between text-sm">
              <span className="text-slate-400">Frais plateforme</span>
              <span className="text-white font-medium">0,8 %</span>
            </div>
            <div className="flex items-center justify-between text-sm mt-2">
              <span className="text-slate-400">Frais SWIFT/SEPA</span>
              <span className="text-white font-medium">25 USD</span>
            </div>
            <div className="border-t border-slate-700 mt-3 pt-3 flex items-center justify-between">
              <span className="text-slate-300">Total frais</span>
              <span className="text-green-400 font-bold">~105 USD</span>
            </div>
            <div className="flex items-center justify-between mt-1">
              <span className="text-xs text-slate-500">vs banque traditionnelle : ~350 USD</span>
              <span className="text-xs text-green-400">-70 %</span>
            </div>
          </div>
          <Button onClick={() => setStep('fx')} className="w-full bg-blue-500 hover:bg-blue-600 text-white">
            Vérifier le taux de change
          </Button>
        </div>
      </div>
    )
  }

  // FX step
  return (
    <div className="min-h-screen bg-slate-950 text-white pb-20">
      <div className="bg-slate-900 px-6 pt-8 pb-6">
        <div className="max-w-sm mx-auto">
          <button onClick={() => setStep('payment')} className="flex items-center gap-2 text-slate-400 mb-4">
            <ArrowLeft className="w-4 h-4" />
            <span className="text-sm">Retour</span>
          </button>
          <h1 className="text-xl font-bold">Taux de change</h1>
          <p className="text-sm text-slate-400">Verrouillage et hedging</p>
        </div>
      </div>
      <div className="max-w-sm mx-auto px-6 py-6 space-y-4">
        <Card className="bg-slate-900 border-slate-800">
          <CardContent className="p-4">
            <div className="flex items-center justify-between mb-3">
              <span className="text-sm text-slate-400">Taux spot USD/XOF</span>
              <span className="text-lg font-bold text-white">605,25</span>
            </div>
            <div className="h-2 bg-slate-800 rounded-full overflow-hidden">
              <div className="h-full bg-green-500 w-3/4" />
            </div>
            <p className="text-xs text-slate-500 mt-2">Évolution 24h : +0,15 %</p>
          </CardContent>
        </Card>

        <h3 className="text-sm font-semibold text-slate-300">Options de hedging</h3>
        <div className="space-y-2">
          <button className="w-full bg-slate-900 border border-slate-700 rounded-lg p-4 text-left hover:border-blue-500 transition">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium">Verrouillage 48h</p>
                <p className="text-xs text-slate-500">Taux fixe jusqu'à exécution</p>
              </div>
              <span className="text-sm text-blue-400 font-medium">Gratuit</span>
            </div>
          </button>
          <button className="w-full bg-slate-900 border border-slate-700 rounded-lg p-4 text-left hover:border-blue-500 transition">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium">Forward 30 jours</p>
                <p className="text-xs text-slate-500">Taux fixe pour paiement futur</p>
              </div>
              <span className="text-sm text-blue-400 font-medium">+0,3 %</span>
            </div>
          </button>
          <button className="w-full bg-slate-900 border border-slate-700 rounded-lg p-4 text-left hover:border-blue-500 transition">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium">Forward 90 jours</p>
                <p className="text-xs text-slate-500">Taux fixe trimestriel</p>
              </div>
              <span className="text-sm text-blue-400 font-medium">+0,6 %</span>
            </div>
          </button>
        </div>

        <Button className="w-full bg-green-500 hover:bg-green-600 text-white mt-4">
          <Shield className="w-4 h-4 mr-2" />
          Verrouiller le taux et exécuter
        </Button>
        <p className="text-center text-xs text-slate-500">
          Preuve de paiement conforme DGI/BCEAO générée automatiquement
        </p>
      </div>
    </div>
  )
}
