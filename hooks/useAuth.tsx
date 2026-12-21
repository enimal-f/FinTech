import { createContext, useContext, useState, type ReactNode } from 'react'

interface User {
  name: string
  phone: string
  kycLevel: number
  balance: number
  currency: string
}

interface AuthContextType {
  user: User | null
  login: (phone: string) => void
  logout: () => void
  updateKyc: (level: number) => void
}

const AuthContext = createContext<AuthContextType | null>(null)

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>({
    name: 'Kouassi Jean',
    phone: '+225 07 XX XX XX XX',
    kycLevel: 2,
    balance: 245000,
    currency: 'XOF'
  })

  const login = (phone: string) => {
    setUser({
      name: 'Kouassi Jean',
      phone,
      kycLevel: 1,
      balance: 0,
      currency: 'XOF'
    })
  }

  const logout = () => setUser(null)
  const updateKyc = (level: number) => setUser(u => u ? { ...u, kycLevel: level } : null)

  return (
    <AuthContext.Provider value={{ user, login, logout, updateKyc }}>
      {children}
    </AuthContext.Provider>
  )
}

export function useAuth() {
  const ctx = useContext(AuthContext)
  if (!ctx) throw new Error('useAuth must be inside AuthProvider')
  return ctx
}
