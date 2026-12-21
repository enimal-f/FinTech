import { Link } from 'react-router'
import { Smartphone, Globe, Shield, Zap, ChevronRight, CreditCard, Wallet, QrCode, Briefcase, ArrowRightLeft, Building2 } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Card, CardContent } from '@/components/ui/card'

export default function Home() {
  return (
    <div className="min-h-screen bg-slate-950 text-white">
      {/* Hero */}
      <div className="relative overflow-hidden bg-slate-900 pb-16 pt-12 px-6">
        <div className="absolute top-0 right-0 w-64 h-64 bg-blue-500/10 rounded-full blur-3xl" />
        <div className="max-w-md mx-auto text-center relative z-10">
          <div className="inline-flex items-center gap-2 bg-blue-500/20 text-blue-300 px-3 py-1 rounded-full text-xs font-medium mb-4">
            <span className="w-2 h-2 bg-blue-400 rounded-full animate-pulse" />
            Prototype MVP — Oct 2026
          </div>
          <h1 className="text-3xl font-bold mb-2">FINTECH-CI</h1>
          <p className="text-slate-400 text-sm mb-2">
            <b>Hub C2C + B2B</b> · Transferts multi-corridor · Paiements professionnels
          </p>
          <p className="text-blue-400 text-sm mb-6">
            CIV ↔ France · USA · Canada · Intra-Afrique · UK
          </p>
          <div className="flex gap-3 justify-center">
            <Link to="/login">
              <Button className="bg-blue-500 hover:bg-blue-600 text-white px-6">Accéder au prototype</Button>
            </Link>
            <Link to="/admin">
              <Button variant="outline" className="border-slate-600 text-slate-300 hover:bg-slate-800">Back-Office</Button>
            </Link>
          </div>
          <div className="mt-4">
            <Link to="/compare">
              <Button variant="ghost" className="text-xs text-purple-400 hover:text-purple-300">
                Voir la comparaison avec Djamo
              </Button>
            </Link>
          </div>
        </div>
      </div>

      {/* Features */}
      <div className="max-w-md mx-auto px-6 py-10">
        <h2 className="text-lg font-semibold mb-4 text-center">Services disponibles</h2>
        <div className="grid grid-cols-2 gap-3">
          <Card className="bg-slate-900 border-slate-800">
            <CardContent className="p-4 text-center">
              <Globe className="w-8 h-8 text-blue-400 mx-auto mb-2" />
              <p className="text-sm font-medium">Transferts P2P</p>
              <p className="text-xs text-slate-500">5 corridors, bidirectionnel</p>
            </CardContent>
          </Card>
          <Card className="bg-slate-900 border-slate-800">
            <CardContent className="p-4 text-center">
              <Wallet className="w-8 h-8 text-green-400 mx-auto mb-2" />
              <p className="text-sm font-medium">Wallet</p>
              <p className="text-xs text-slate-500">Multi-devises</p>
            </CardContent>
          </Card>
          <Card className="bg-slate-900 border-slate-800">
            <CardContent className="p-4 text-center">
              <CreditCard className="w-8 h-8 text-purple-400 mx-auto mb-2" />
              <p className="text-sm font-medium">Factures</p>
              <p className="text-xs text-slate-500">SODECI, CIE, etc.</p>
            </CardContent>
          </Card>
          <Card className="bg-slate-900 border-slate-800">
            <CardContent className="p-4 text-center">
              <QrCode className="w-8 h-8 text-orange-400 mx-auto mb-2" />
              <p className="text-sm font-medium">QR Paiement</p>
              <p className="text-xs text-slate-500">Marchands</p>
            </CardContent>
          </Card>
          <Card className="bg-slate-900 border-slate-800">
            <CardContent className="p-4 text-center">
              <Briefcase className="w-8 h-8 text-blue-400 mx-auto mb-2" />
              <p className="text-sm font-medium">Business B2B</p>
              <p className="text-xs text-slate-500">Fournisseurs, dividendes</p>
            </CardContent>
          </Card>
          <Card className="bg-slate-900 border-slate-800">
            <CardContent className="p-4 text-center">
              <ArrowRightLeft className="w-8 h-8 text-purple-400 mx-auto mb-2" />
              <p className="text-sm font-medium">Multi-rails</p>
              <p className="text-xs text-slate-500">Wave, OM, Moov, cash</p>
            </CardContent>
          </Card>
        </div>
      </div>

      {/* Architecture */}
      <div className="max-w-md mx-auto px-6 pb-10">
        <h2 className="text-lg font-semibold mb-4 text-center">Architecture Hub</h2>
        <div className="space-y-3">
          <div className="flex items-center gap-3 bg-slate-900 border border-slate-800 rounded-lg p-3">
            <Smartphone className="w-5 h-5 text-blue-400 shrink-0" />
            <div>
              <p className="text-sm font-medium">Apps Mobile + Web + API</p>
              <p className="text-xs text-slate-500">C2C consumer + B2B ERP (SAGE, QuickBooks)</p>
            </div>
            <ChevronRight className="w-4 h-4 text-slate-600 ml-auto" />
          </div>
          <div className="flex items-center gap-3 bg-slate-900 border border-slate-800 rounded-lg p-3">
            <Zap className="w-5 h-5 text-yellow-400 shrink-0" />
            <div>
              <p className="text-sm font-medium">API Gateway & Routing Engine</p>
              <p className="text-xs text-slate-500">Multi-rails : SEPA, ACH, SWIFT, Wave, OM, Moov</p>
            </div>
            <ChevronRight className="w-4 h-4 text-slate-600 ml-auto" />
          </div>
          <div className="flex items-center gap-3 bg-slate-900 border border-slate-800 rounded-lg p-3">
            <Shield className="w-5 h-5 text-green-400 shrink-0" />
            <div>
              <p className="text-sm font-medium">Sécurité & Conformité</p>
              <p className="text-xs text-slate-500">AES-256 · 2FA · PCI-DSS · KYC 3 niveaux · BCEAO</p>
            </div>
            <ChevronRight className="w-4 h-4 text-slate-600 ml-auto" />
          </div>
          <div className="flex items-center gap-3 bg-slate-900 border border-slate-800 rounded-lg p-3">
            <Building2 className="w-5 h-5 text-purple-400 shrink-0" />
            <div>
              <p className="text-sm font-medium">Module B2B</p>
              <p className="text-xs text-slate-500">Hedging FX, rapatriement dividendes, API ERP</p>
            </div>
            <ChevronRight className="w-4 h-4 text-slate-600 ml-auto" />
          </div>
        </div>
      </div>

      {/* Footer */}
      <div className="text-center pb-8 text-xs text-slate-600">
        <p>FINTECH-CI — Prototype MVP à des fins de démonstration</p>
        <p>Hub C2C + B2B · Multi-corridor · Multi-rails · API ouvertes</p>
      </div>
    </div>
  )
}
