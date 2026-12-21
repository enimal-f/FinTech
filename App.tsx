import { Routes, Route } from 'react-router'
import { AuthProvider } from './hooks/useAuth'
import Home from './pages/Home'
import Login from './pages/Login'
import Onboarding from './pages/Onboarding'
import Dashboard from './pages/Dashboard'
import Transfer from './pages/Transfer'
import Bills from './pages/Bills'
import Savings from './pages/Savings'
import Insurance from './pages/Insurance'
import QRPay from './pages/QRPay'
import History from './pages/History'
import Profile from './pages/Profile'
import Admin from './pages/Admin'
import Business from './pages/Business'
import DjamoCompare from './pages/DjamoCompare'

export default function App() {
  return (
    <AuthProvider>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/login" element={<Login />} />
        <Route path="/onboarding" element={<Onboarding />} />
        <Route path="/dashboard" element={<Dashboard />} />
        <Route path="/transfer" element={<Transfer />} />
        <Route path="/bills" element={<Bills />} />
        <Route path="/savings" element={<Savings />} />
        <Route path="/insurance" element={<Insurance />} />
        <Route path="/qrpay" element={<QRPay />} />
        <Route path="/history" element={<History />} />
        <Route path="/profile" element={<Profile />} />
        <Route path="/admin" element={<Admin />} />
        <Route path="/business" element={<Business />} />
        <Route path="/compare" element={<DjamoCompare />} />
      </Routes>
    </AuthProvider>
  )
}
