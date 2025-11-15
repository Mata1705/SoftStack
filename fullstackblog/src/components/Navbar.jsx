import './Navbar.css'

function navigate(path) {
  window.history.pushState({}, '', path)
  window.dispatchEvent(new PopStateEvent('popstate'))
}

function Navbar() {
  return (
    <header className="navbar">
      <div className="navbar__inner">
        <div className="navbar__left">
          <button className="link brand" onClick={() => navigate('/')}>SoftStack</button>
        </div>
        <nav className="navbar__right">
          <button className="link" onClick={() => navigate('/register')}>Register</button>
          <button className="link" onClick={() => navigate('/login')}>Login</button>
          <button
            className="link"
            onClick={async () => {
              try { await fetch('/api/auth/logout', { method: 'POST' }) } catch {}
              localStorage.removeItem('token')
              navigate('/login')
            }}
          >Logout</button>
        </nav>
      </div>
    </header>
  )
}

export default Navbar