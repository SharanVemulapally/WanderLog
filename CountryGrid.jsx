import { useState } from 'react'
import { useNavigate, Link } from 'react-router-dom'
import { registerUser } from '../../api/authApi'
import { useAuth } from '../../context/AuthContext'

export default function SignupForm() {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [showPass, setShowPass] = useState(false)
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)
  const { login } = useAuth()
  const navigate = useNavigate()

  const handleSubmit = async (e) => {
    e.preventDefault()
    if (!email || !password) { setError('Please fill in all fields.'); return }
    if (password.length < 6) { setError('Password must be at least 6 characters.'); return }
    setError('')
    setLoading(true)
    try {
      const data = await registerUser({ email, password })
      login({ email, token: data.token, id: data.id || email })
      navigate('/explore', { replace: true })
    } catch (err) {
      setError(err.message)
    } finally {
      setLoading(false)
    }
  }

  const fillDemo = () => {
    setEmail('eve.holt@reqres.in')
    setPassword('pistol')
  }

  return (
    <form onSubmit={handleSubmit} className="auth-form fade-up">
      <h2 className="auth-form__title">Start exploring!</h2>
      <p className="auth-form__sub">Create your WanderLog account.</p>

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
            placeholder="Min. 6 characters"
            value={password}
            onChange={e => setPassword(e.target.value)}
            autoComplete="new-password"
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
        {loading ? <span className="btn-spinner" /> : 'Create Account'}
      </button>

      <div className="auth-divider"><span>or</span></div>

      <div className="auth-footer">
        Already have an account?{' '}
        <Link to="/login" className="auth-link">Sign in</Link>
      </div>
    </form>
  )
}
