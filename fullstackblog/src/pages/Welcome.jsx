import { useEffect, useState } from 'react'
import './Welcome.css'

function Welcome() {
  const [posts, setPosts] = useState([])

  useEffect(() => {
    (async () => {
      try {
        const res = await fetch('/api/posts')
        if (res.ok) {
          const data = await res.json()
          setPosts(Array.isArray(data) ? data : [])
        }
      } catch {}
    })()
  }, [])

  return (
    <main className="welcome">
      <h1 className="welcome__title">Welcome</h1>

      <div className="subnav">
        <div className="subnav__left">All Posts</div>
        <div className="subnav__right">
          <button
            className="btn btn--primary"
            type="button"
            onClick={() => {
              window.history.pushState({}, '', '/create')
              window.dispatchEvent(new PopStateEvent('popstate'))
            }}
          >Create Post</button>
        </div>
      </div>

      {posts.length === 0 ? (
        <p className="welcome__empty">No posts yet.</p>
      ) : (
        <ul className="posts">
          {posts.map((p) => (
            <li className="post" key={p.id}>
              <div
                className="post__menu"
                aria-label="post menu"
                onClick={(e) => {
                  e.stopPropagation()
                  window.history.pushState({}, '', `/post/${p.id}`)
                  window.dispatchEvent(new PopStateEvent('popstate'))
                }}
              >⋯</div>
              <h3 className="post__title">{typeof p === 'string' ? p : p?.title || 'Untitled'}</h3>
              {p?.subtitle ? <p className="post__excerpt">{p.subtitle}</p> : p?.excerpt ? <p className="post__excerpt">{p.excerpt}</p> : null}
            </li>
          ))}
        </ul>
      )}
    </main>
  )
}

export default Welcome