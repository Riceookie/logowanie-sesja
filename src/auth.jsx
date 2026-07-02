import { createContext, useContext, useEffect, useState } from 'react'
import { supabase } from './supabaseClient.js'

// Kontekst uwierzytelnienia: udostępnia bieżącą sesję i funkcje auth całej apce.
const AuthContext = createContext(null)

export function AuthProvider({ children }) {
  const [session, setSession] = useState(null)
  const [loading, setLoading] = useState(true) // czekamy na pierwsze sprawdzenie sesji

  useEffect(() => {
    // 1) odczytaj istniejącą sesję (np. po odświeżeniu strony),
    supabase.auth.getSession().then(({ data }) => {
      setSession(data.session)
      setLoading(false)
    })
    // 2) i nasłuchuj zmian (logowanie/wylogowanie/odświeżenie tokenu).
    const { data: sub } = supabase.auth.onAuthStateChange((_event, s) => {
      setSession(s)
    })
    return () => sub.subscription.unsubscribe()
  }, [])

  const value = {
    session,
    user: session?.user ?? null,
    loading,
    signUp: (email, password) => supabase.auth.signUp({ email, password }),
    signIn: (email, password) => supabase.auth.signInWithPassword({ email, password }),
    signOut: () => supabase.auth.signOut(),
  }

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>
}

export function useAuth() {
  const ctx = useContext(AuthContext)
  if (!ctx) throw new Error('useAuth musi być użyte wewnątrz <AuthProvider>')
  return ctx
}
