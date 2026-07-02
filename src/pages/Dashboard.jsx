import { useNavigate } from 'react-router-dom'
import { useAuth } from '../auth.jsx'

// Trasa chroniona — renderowana tylko, gdy istnieje sesja (patrz ProtectedRoute).
export default function Dashboard() {
  const { user, signOut } = useAuth()
  const navigate = useNavigate()

  async function logout() {
    await signOut() // kończy sesję (usuwa token, unieważnia po stronie Supabase)
    navigate('/login', { replace: true })
  }

  return (
    <main className="center">
      <div className="card auth">
        <span className="badge">🔒 strefa chroniona</span>
        <h1>Panel</h1>
        <p className="muted">Widzisz tę stronę, bo jesteś zalogowany.</p>

        <ul className="facts">
          <li>Zalogowano jako: <strong>{user?.email}</strong></li>
          <li>ID użytkownika: <code>{user?.id}</code></li>
          {user?.last_sign_in_at && (
            <li>Ostatnie logowanie: {new Date(user.last_sign_in_at).toLocaleString('pl-PL')}</li>
          )}
        </ul>

        <button className="btn full danger" onClick={logout}>Wyloguj się</button>
      </div>
    </main>
  )
}
