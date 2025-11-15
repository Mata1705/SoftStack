import { useEffect, useState } from 'react'
import './App.css'
import Home from './pages/Home.jsx'
import Register from './pages/Register.jsx'
import Login from './pages/Login.jsx'
import Welcome from './pages/Welcome.jsx'
import CreatePost from './pages/CreatePost.jsx'
import PostDetailsPage from './pages/PostDetailsPage.jsx'
import Navbar from './components/Navbar.jsx'

function App() {
  const [path, setPath] = useState(window.location.pathname)

  useEffect(() => {
    const onPop = () => setPath(window.location.pathname)
    window.addEventListener('popstate', onPop)
    return () => window.removeEventListener('popstate', onPop)
  }, [])

  let content = <Home />
  if (path === '/login') content = <Login />
  else if (path === '/register') content = <Register />
  else if (path === '/welcome') content = <Welcome />
  else if (path.startsWith('/post/')) {
    const id = path.split('/')[2] ?? ''
    content = <PostDetailsPage id={id} />
  } else if (path === '/create') content = <CreatePost />

  return (
    <>
      <Navbar />
      {content}
    </>
  )
}

export default App
