import { useState } from 'react'
import { useNavigate, Link, useLocation } from 'react-router-dom'
import { loginUser } from '../../api/authApi'
import { useAuth } from '../../context/AuthContext'

export default function LoginForm() {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [showPass, setShowPass] = useState(false)
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)
  const { login } = useAuth()
  const navigate = useNavigate()
  const location = useLocation()
  const from = location.state?.from?.pathname || '/explore'

  const handleSubmit = async (e) => {
    e.preventDefault()
    if (!email || !password) { setError('Please fill in all fields.'); return }
    setError('')
    setLoading(true)
    try {
      const data = await loginUser({ email, password })
      login({ email, token: data.token, id: data.id || email })
      navigate(from, { replace: true })
    } catch (err) {
      setError(err.message)
    } finally {
      setLoading(false)
    }
  }

  const fillDemo = () => {
    setEmail('eve.holt@reqres.in')
    setPassword('cityslicka')
  }

  return (
    <form onSubmit={handleSubmit} className="auth-form fade-up">
      <h2 className="auth-form__title">Welcome back!</h2>
      <p className="auth-form__sub">Sign in to continue your adventures.</p>

      {error && (
        <div className="error-banner">
          <span>⚠️</span> {error}
        </div>
      )}

      <div className="form-group">
        <label className="form-label">Email</label>
        <div className="input-wrap">
          <span className="input-icon">✉️</span>
          <input
            className="form-input"
            type="email"
            placeholder="you@example.com"
            value={email}
            onChange={e => setEmail(e.target.value)}
            autoComplete="email"
          />
        </div>
      </div>

      <div className="form-group">
        <label className="form-label">Password</label>
        <div className="input-wrap">
          <span className="input-icon">🔒</span>
          <input
            className="form-input"
            type={showPass ? 'text' : 'password'}
            placeholder="••••••••••"
            value={password}
            onChange={e => setPassword(e.target.value)}
            autoComplete="current-password"
          />
          <button type="button" className="pass-toggle" onClick={() => setShowPass(v => !v)}>
            {showPass ? '🙈' : '👁️'}
          </button>
        </div>
      </div>

      <button type="button" className="forgot-link" onClick={fillDemo}>
        Use demo credentials
      </button>

      <button type="submit" className="btn-primary" style={{ width: '100%' }} disabled={loading}>
        {loading ? <span className="btn-spinner" /> : 'Sign In'}
      </button>

      <div className="auth-divider"><span>or</span></div>

      <div className="auth-footer">
        Don't have an account?{' '}
        <Link to="/signup" className="auth-link">Create account</Link>
      </div>
    </form>
  )
}
