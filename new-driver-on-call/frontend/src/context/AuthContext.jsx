import { createContext, useContext, useEffect, useMemo, useState } from 'react'
import { api } from '../services/api'

const AuthContext = createContext(null)

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const token = localStorage.getItem('doc_token')
    if (!token) {
      setLoading(false)
      return
    }
    api.me()
      .then((data) => setUser(data.user))
      .catch(() => localStorage.removeItem('doc_token'))
      .finally(() => setLoading(false))
  }, [])

  const value = useMemo(() => ({
    user,
    loading,
    isAuthenticated: Boolean(user),
    isAdmin: Boolean(user?.is_staff || user?.is_superuser),
    async login(credentials) {
      const data = await api.login(credentials)
      localStorage.setItem('doc_token', data.token)
      setUser(data.user)
      return data.user
    },
    async register(payload) {
      const data = await api.register(payload)
      localStorage.setItem('doc_token', data.token)
      setUser(data.user)
      return data.user
    },
    logout() {
      localStorage.removeItem('doc_token')
      setUser(null)
    },
  }), [user, loading])

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>
}

export function useAuth() {
  const context = useContext(AuthContext)
  if (!context) throw new Error('useAuth must be used inside AuthProvider')
  return context
}
