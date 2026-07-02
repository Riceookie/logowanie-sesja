import { Navigate } from 'react-router-dom'
import { useAuth } from '../auth.jsx'

// Opakowanie trasy chronionej: bez sesji przekierowuje na /login.
export default function ProtectedRoute({ children }) {
  const { session, loading } = useAuth()

  if (loading) return <p className="center muted">Sprawdzanie sesji…</p>
  if (!session) return <Navigate to="/login" replace />
  return children
}
