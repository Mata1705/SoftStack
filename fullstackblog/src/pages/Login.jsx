import { useState } from 'react'
import './Login.css'

function Login() {
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)

  const handleSubmit = async (e) => {
    e.preventDefault()
    setError('')
    setLoading(true)
    const form = new FormData(e.currentTarget)
    const payload = { email: form.get('email'), password: form.get('password') }
    try {
      const res = await fetch('/api/auth/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      })
      if (!res.ok) {
        const data = await res.json().catch(() => ({}))
        setError(data?.error || 'Login failed')
        return
      }
      const data = await res.json().catch(() => ({}))
      if (data?.token) localStorage.setItem('token', data.token)
      window.history.pushState({}, '', '/welcome')
      window.dispatchEvent(new PopStateEvent('popstate'))
    } catch (e) {
      setError('Network error')
    } finally {
      setLoading(false)
    }
  }

  return (
    <main className="login">
      <h1 className="login__title">Login</h1>
      <form className="login__form" onSubmit={handleSubmit}>
        <label className="field">
          <span className="field__label">Email</span>
          <input className="field__input" type="email" name="email" placeholder="you@example.com" required />
        </label>
        <label className="field">
          <span className="field__label">Password</span>
          <input className="field__input" type="password" name="password" placeholder="••••••••" required />
        </label>
        <button className="btn btn--primary" type="submit" disabled={loading}>{loading ? 'Signing in…' : 'Sign In'}</button>
        {error ? <p className="form-error">{error}</p> : null}
      </form>
    </main>
  )
}

export default Login