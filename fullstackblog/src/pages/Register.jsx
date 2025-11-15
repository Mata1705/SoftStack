import { useState } from 'react'
import './Register.css'

function Register() {
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)

  const handleSubmit = async (e) => {
    e.preventDefault()
    setError('')
    setLoading(true)
    const form = new FormData(e.currentTarget)
    const payload = {
      name: form.get('name'),
      email: form.get('email'),
      password: form.get('password'),
    }
    try {
      const res = await fetch('/api/auth/signup', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      })
      if (!res.ok) {
        const data = await res.json().catch(() => ({}))
        setError(data?.error || 'Registration failed')
        return
      }
      window.history.pushState({}, '', '/login')
      window.dispatchEvent(new PopStateEvent('popstate'))
    } catch (e) {
      setError('Network error')
    } finally {
      setLoading(false)
    }
  }

  return (
    <main className="register">
      <h1 className="register__title">Registration</h1>
      <form className="register__form" onSubmit={handleSubmit}>
        <label className="field">
          <span className="field__label">Name</span>
          <input className="field__input" type="text" name="name" placeholder="Your name" required />
        </label>
        <label className="field">
          <span className="field__label">Email</span>
          <input className="field__input" type="email" name="email" placeholder="you@example.com" required />
        </label>
        <label className="field">
          <span className="field__label">Password</span>
          <input className="field__input" type="password" name="password" placeholder="••••••••" required />
        </label>
        <button className="btn btn--primary" type="submit" disabled={loading}>{loading ? 'Creating…' : 'Create Account'}</button>
        {error ? <p className="form-error">{error}</p> : null}
      </form>
    </main>
  )
}

export default Register