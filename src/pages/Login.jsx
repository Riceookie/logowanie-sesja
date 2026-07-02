import { useState } from 'react'
import { Navigate, useNavigate } from 'react-router-dom'
import { useAuth } from '../auth.jsx'

// Tłumaczy typowe komunikaty Supabase na czytelne polskie.
function pl(message) {
  const m = (message || '').toLowerCase()
  if (m.includes('invalid login credentials')) return 'Złe dane logowania (e-mail lub hasło).'
  if (m.includes('already registered')) return 'Konto z tym e-mailem już istnieje.'
  if (m.includes('at least 6')) return 'Hasło musi mieć co najmniej 6 znaków.'
  if (m.includes('invalid format') || m.includes('unable to validate email')) return 'Nieprawidłowy adres e-mail.'
  if (m.includes('email not confirmed')) return 'Potwierdź najpierw adres e-mail (sprawdź skrzynkę).'
  return message || 'Wystąpił błąd.'
}

export default function Login() {
  const { session, signIn, signUp } = useAuth()
  const navigate = useNavigate()

  const [mode, setMode] = useState('login') // 'login' | 'register'
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [busy, setBusy] = useState(false)
  const [error, setError] = useState(null)
  const [info, setInfo] = useState(null)

  // Zalogowany użytkownik nie potrzebuje ekranu logowania.
  if (session) return <Navigate to="/dashboard" replace />

  async function onSubmit(e) {
    e.preventDefault()
    setError(null)
    setInfo(null)
    setBusy(true)
    try {
      if (mode === 'login') {
        const { error } = await signIn(email.trim(), password)
        if (error) throw error
        navigate('/dashboard', { replace: true })
      } else {
        const { data, error } = await signUp(email.trim(), password)
        if (error) throw error
        // Jeśli włączone jest potwierdzanie e-maila, sesji jeszcze nie ma.
        if (!data.session) {
          setInfo('Konto utworzone. Sprawdź e-mail, aby potwierdzić, a potem zaloguj się.')
          setMode('login')
        } else {
          navigate('/dashboard', { replace: true })
        }
      }
    } catch (err) {
      setError(pl(err.message))
    } finally {
      setBusy(false)
    }
  }

  return (
    <main className="center">
      <div className="card auth">
        <h1>🔐 {mode === 'login' ? 'Logowanie' : 'Rejestracja'}</h1>

        <div className="tabs">
          <button
            className={mode === 'login' ? 'tab active' : 'tab'}
            onClick={() => { setMode('login'); setError(null); setInfo(null) }}
          >
            Zaloguj
          </button>
          <button
            className={mode === 'register' ? 'tab active' : 'tab'}
            onClick={() => { setMode('register'); setError(null); setInfo(null) }}
          >
            Załóż konto
          </button>
        </div>

        <form onSubmit={onSubmit}>
          <label>E-mail
            <input
              className="input"
              type="email"
              autoComplete="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />
          </label>
          <label>Hasło
            <input
              className="input"
              type="password"
              autoComplete={mode === 'login' ? 'current-password' : 'new-password'}
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              minLength={6}
              required
            />
          </label>

          {error && <p className="banner error">⚠️ {error}</p>}
          {info && <p className="banner info">✅ {info}</p>}

          <button className="btn full" disabled={busy}>
            {busy ? 'Chwilka…' : mode === 'login' ? 'Zaloguj się' : 'Zarejestruj się'}
          </button>
        </form>
      </div>
    </main>
  )
}
