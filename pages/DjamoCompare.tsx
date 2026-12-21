import { Link } from 'react-router'
import { ArrowLeft, Check, Smartphone, Globe, ArrowRightLeft, Building2, Zap, Users, CreditCard, TrendingUp } from 'lucide-react'
import { Card, CardContent } from '@/components/ui/card'
import { Button } from '@/components/ui/button'

export default function DjamoCompare() {
  const features = [
    {
      label: 'Direction des transferts',
      fintech: 'Bidirectionnel (CIV ↔ Diaspora)',
      djamo: 'Unidirectionnel (Diaspora → CIV)',
      fintechIcon: ArrowRightLeft,
      djamoIcon: ArrowRightLeft,
      fintechBetter: true,
    },
    {
      label: 'Nombre de corridors',
      fintech: '5+ (France, USA, Canada, UK, Intra-Afrique)',
      djamo: '1 (via Sendwave uniquement)',
      fintechIcon: Globe,
      djamoIcon: Globe,
      fintechBetter: true,
    },
    {
      label: 'Rails de sortie',
      fintech: 'Multi-rails (Wave, OM, Moov, M-Pesa, cash agents)',
      djamo: 'Mono-rail (Sendwave)',
      fintechIcon: Zap,
      djamoIcon: Zap,
      fintechBetter: true,
    },
    {
      label: 'Segment B2B',
      fintech: 'Oui — Paiements fournisseurs, dividendes, hedging',
      djamo: 'Non — C2C uniquement',
      fintechIcon: Building2,
      djamoIcon: Building2,
      fintechBetter: true,
    },
    {
      label: 'API ouvertes',
      fintech: 'Oui — ERP SAGE, QuickBooks, SAP',
      djamo: 'Non — App fermée',
      fintechIcon: Zap,
      djamoIcon: Zap,
      fintechBetter: true,
    },
    {
      label: 'Super-app C2C',
      fintech: 'Transferts, wallet, factures, épargne, assurance, QR',
      djamo: 'Épargne, crédit, investissement, cartes, factures, transferts',
      fintechIcon: Smartphone,
      djamoIcon: Smartphone,
      fintechBetter: false,
    },
    {
      label: 'Base utilisateurs',
      fintech: 'En croissance (objectif 50K An 3)',
      djamo: '1 000 000+ utilisateurs actifs',
      fintechIcon: Users,
      djamoIcon: Users,
      fintechBetter: false,
    },
    {
      label: 'Cartes virtuelles',
      fintech: 'Non (roadmap An 3)',
      djamo: 'Oui — Visa virtuelle',
      fintechIcon: CreditCard,
      djamoIcon: CreditCard,
      fintechBetter: false,
    },
    {
      label: 'Crédit / Micro-finance',
      fintech: 'Non (roadmap An 4)',
      djamo: 'Oui — Crédit à la consommation',
      fintechIcon: TrendingUp,
      djamoIcon: TrendingUp,
      fintechBetter: false,
    },
  ]

  return (
    <div className="min-h-screen bg-slate-950 text-white pb-20">
      {/* Header */}
      <div className="bg-slate-900 px-6 pt-8 pb-6">
        <div className="max-w-sm mx-auto">
          <Link to="/dashboard" className="flex items-center gap-2 text-slate-400 mb-4">
            <ArrowLeft className="w-4 h-4" />
            <span className="text-sm">Retour</span>
          </Link>
          <h1 className="text-xl font-bold">Pourquoi FINTECH-CI ?</h1>
          <p className="text-sm text-slate-400">Comparaison avec Djamo × Sendwave</p>
        </div>
      </div>

      {/* Context */}
      <div className="max-w-sm mx-auto px-6 py-4">
        <div className="bg-blue-500/10 border border-blue-500/20 rounded-lg p-3 mb-4">
          <p className="text-xs text-blue-300">
            <b>Djamo</b> est une super-app financière ivoirienne avec 1 M+ utilisateurs. 
            Son partenariat avec Sendwave (annoncé oct. 2026) permet les transferts depuis la diaspora — 
            mais dans un seul sens avec un seul partenaire.
          </p>
        </div>
      </div>

      {/* Comparison Table */}
      <div className="max-w-sm mx-auto px-6">
        <h2 className="text-sm font-semibold text-slate-300 mb-3">Comparaison détaillée</h2>
        <div className="space-y-3">
          {features.map((f, i) => (
            <Card key={i} className="bg-slate-900 border-slate-800">
              <CardContent className="p-4">
                <p className="text-xs text-slate-500 uppercase tracking-wider mb-2">{f.label}</p>
                <div className="grid grid-cols-2 gap-3">
                  <div className={`rounded-lg p-3 ${f.fintechBetter ? 'bg-blue-500/10 border border-blue-500/20' : 'bg-slate-800/50'}`}>
                    <div className="flex items-center gap-2 mb-1">
                      <f.fintechIcon className="w-4 h-4 text-blue-400" />
                      <span className="text-xs font-bold text-blue-400">FINTECH-CI</span>
                      {f.fintechBetter && <Check className="w-3 h-3 text-green-400 ml-auto" />}
                    </div>
                    <p className="text-xs text-slate-300">{f.fintech}</p>
                  </div>
                  <div className={`rounded-lg p-3 ${!f.fintechBetter ? 'bg-purple-500/10 border border-purple-500/20' : 'bg-slate-800/50'}`}>
                    <div className="flex items-center gap-2 mb-1">
                      <f.djamoIcon className="w-4 h-4 text-purple-400" />
                      <span className="text-xs font-bold text-purple-400">Djamo</span>
                      {!f.fintechBetter && <Check className="w-3 h-3 text-green-400 ml-auto" />}
                    </div>
                    <p className="text-xs text-slate-300">{f.djamo}</p>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>

      {/* Summary */}
      <div className="max-w-sm mx-auto px-6 mt-6">
        <Card className="bg-slate-900 border-slate-800">
          <CardContent className="p-4">
            <h3 className="text-sm font-semibold mb-3">Notre positionnement</h3>
            <div className="space-y-2">
              <div className="flex items-start gap-2">
                <Check className="w-4 h-4 text-green-400 shrink-0 mt-0.5" />
                <p className="text-xs text-slate-300">Djamo valide le marché C2C — nous le complémentons avec le <b>B2B</b></p>
              </div>
              <div className="flex items-start gap-2">
                <Check className="w-4 h-4 text-green-400 shrink-0 mt-0.5" />
                <p className="text-xs text-slate-300">Multi-rails = meilleur taux et disponibilité vs mono-partenaire</p>
              </div>
              <div className="flex items-start gap-2">
                <Check className="w-4 h-4 text-green-400 shrink-0 mt-0.5" />
                <p className="text-xs text-slate-300">API ouvertes = intégration ERP pour les entreprises import/export</p>
              </div>
              <div className="flex items-start gap-2">
                <Check className="w-4 h-4 text-green-400 shrink-0 mt-0.5" />
                <p className="text-xs text-slate-300">Bidirectionnel = envoi ET réception, pas seulement diaspora→CIV</p>
              </div>
            </div>
          </CardContent>
        </Card>

        <Link to="/business">
          <Button className="w-full mt-4 bg-blue-500 hover:bg-blue-600 text-white">
            Découvrir FINTECH-CI Business
          </Button>
        </Link>
      </div>
    </div>
  )
}
