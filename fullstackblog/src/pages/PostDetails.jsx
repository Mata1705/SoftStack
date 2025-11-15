import { useEffect, useState } from 'react'

function PostDetails({ id }) {
  const [post, setPost] = useState(null)
  const [editing, setEditing] = useState(false)
  const [form, setForm] = useState({ title: '', subtitle: '', content: '', author: '', date: '' })

  useEffect(() => {
    (async () => {
      try {
        const res = await fetch(`/api/posts/${id}`)
        if (!res.ok) {
          setPost(undefined)
          return
        }
        const p = await res.json()
        setPost(p)
        setForm({
          title: p.title || '',
          subtitle: p.subtitle || '',
          content: p.content || '',
          author: p.author || '',
          date: p.date || '',
   const http = require('http')
const { parse } = require('url')
const crypto = require('crypto')

const PORT = process.env.PORT || 3000

const users = []
let nextUserId = 1

const posts = []
let nextPostId = 1

function send(res, status, data) {
  const body = data === undefined ? '' : JSON.stringify(data)
  res.writeHead(status, {
    'Content-Type': 'application/json',
    'Access-Control-Allow-Origin': '*',
    'Access-Control-Allow-Methods': 'GET,POST,PUT,DELETE,OPTIONS',
    'Access-Control-Allow-Headers': 'Content-Type,Authorization',
  })
  res.end(body)
}

function readJson(req) {
  return new Promise((resolve, reject) => {
    let data = ''
    req.on('data', (chunk) => (data += chunk))
    req.on('end', () => {
      if (!data) return resolve({})
      try {
        resolve(JSON.parse(data))
      } catch (e) {
        reject(e)
      }
    })
  })
}

function hashPassword(pw) {
  return crypto.createHash('sha256').update(String(pw)).digest('hex')
}

function makeToken() {
  return crypto.randomBytes(24).toString('hex')
}

const server = http.createServer(async (req, res) => {
  const { pathname } = parse(req.url || '', true)

  if (req.method === 'OPTIONS') return send(res, 204)

  // Auth
  if (req.method === 'POST' && pathname === '/api/auth/signup') {
    try {
      const { name, email, password } = await readJson(req)
      if (!name || !email || !password) return send(res, 400, { error: 'Missing fields' })
      if (users.some((u) => u.email === email)) return send(res, 409, { error: 'Email exists' })
      const user = { id: nextUserId++, name, email, passwordHash: hashPassword(password), createdAt: new Date().toISOString() }
      users.push(user)
      return send(res, 201, { id: user.id, name: user.name, email: user.email })
    } catch {
      return send(res, 400, { error: 'Invalid JSON' })
    }
  }

  if (req.method === 'POST' && pathname === '/api/auth/login') {
    try {
      const { email, password } = await readJson(req)
      const user = users.find((u) => u.email === email)
      if (!user || user.passwordHash !== hashPassword(password)) return send(res, 401, { error: 'Invalid credentials' })
      return send(res, 200, { token: makeToken(), user: { id: user.id, name: user.name, email: user.email } })
    } catch {
      return send(res, 400, { error: 'Invalid JSON' })
    }
  }

  if (req.method === 'POST' && pathname === '/api/auth/logout') {
    return send(res, 200, { ok: true })
  }

  // Posts
  if (req.method === 'GET' && pathname === '/api/posts') {
    return send(res, 200, posts)
  }

  if (req.method === 'POST' && pathname === '/api/posts') {
    try {
      const { title, subtitle, content, author, date, image } = await readJson(req)
      if (!title || !content || !author || !date) return send(res, 400, { error: 'Missing fields' })
      const post = { id: nextPostId++, title, subtitle, content, author, date, image: image || null, createdAt: new Date().toISOString() }
      posts.push(post)
      return send(res, 201, post)
    } catch {
      return send(res, 400, { error: 'Invalid JSON' })
    }
  }

  if (req.method === 'GET' && pathname.startsWith('/api/posts/')) {
    const id = Number(pathname.split('/')[3])
    const post = posts.find((p) => p.id === id)
    return post ? send(res, 200, post) : send(res, 404, { error: 'Not found' })
  }

  if (req.method === 'PUT' && pathname.startsWith('/api/posts/')) {
    try {
      const id = Number(pathname.split('/')[3])
      const idx = posts.findIndex((p) => p.id === id)
      if (idx === -1) return send(res, 404, { error: 'Not found' })
      const patch = await readJson(req)
      posts[idx] = { ...posts[idx], ...patch }
      return send(res, 200, posts[idx])
    } catch {
      return send(res, 400, { error: 'Invalid JSON' })
    }
  }

  if (req.method === 'DELETE' && pathname.startsWith('/api/posts/')) {
    const id = Number(pathname.split('/')[3])
    const idx = posts.findIndex((p) => p.id === id)
    if (idx === -1) return send(res, 404, { error: 'Not found' })
    posts.splice(idx, 1)
    return send(res, 204)
  }

  send(res, 404, { error: 'Route not found' })
})

server.listen(PORT, () => {
  console.log(`API listening on http://localhost:${PORT}`)
})const http = require('http')
const { parse } = require('url')
const crypto = require('crypto')

const PORT = process.env.PORT || 3000

const users = []
let nextUserId = 1

const posts = []
let nextPostId = 1

function send(res, status, data) {
  const body = data === undefined ? '' : JSON.stringify(data)
  res.writeHead(status, {
    'Content-Type': 'application/json',
    'Access-Control-Allow-Origin': '*',
    'Access-Control-Allow-Methods': 'GET,POST,PUT,DELETE,OPTIONS',
    'Access-Control-Allow-Headers': 'Content-Type,Authorization',
  })
  res.end(body)
}

function readJson(req) {
  return new Promise((resolve, reject) => {
    let data = ''
    req.on('data', (chunk) => (data += chunk))
    req.on('end', () => {
      if (!data) return resolve({})
      try {
        resolve(JSON.parse(data))
      } catch (e) {
        reject(e)
      }
    })
  })
}

function hashPassword(pw) {
  return crypto.createHash('sha256').update(String(pw)).digest('hex')
}

function makeToken() {
  return crypto.randomBytes(24).toString('hex')
}

const server = http.createServer(async (req, res) => {
  const { pathname } = parse(req.url || '', true)

  if (req.method === 'OPTIONS') return send(res, 204)

  // Auth
  if (req.method === 'POST' && pathname === '/api/auth/signup') {
    try {
      const { name, email, password } = await readJson(req)
      if (!name || !email || !password) return send(res, 400, { error: 'Missing fields' })
      if (users.some((u) => u.email === email)) return send(res, 409, { error: 'Email exists' })
      const user = { id: nextUserId++, name, email, passwordHash: hashPassword(password), createdAt: new Date().toISOString() }
      users.push(user)
      return send(res, 201, { id: user.id, name: user.name, email: user.email })
    } catch {
      return send(res, 400, { error: 'Invalid JSON' })
    }
  }

  if (req.method === 'POST' && pathname === '/api/auth/login') {
    try {
      const { email, password } = await readJson(req)
      const user = users.find((u) => u.email === email)
      if (!user || user.passwordHash !== hashPassword(password)) return send(res, 401, { error: 'Invalid credentials' })
      return send(res, 200, { token: makeToken(), user: { id: user.id, name: user.name, email: user.email } })
    } catch {
      return send(res, 400, { error: 'Invalid JSON' })
    }
  }

  if (req.method === 'POST' && pathname === '/api/auth/logout') {
    return send(res, 200, { ok: true })
  }

  // Posts
  if (req.method === 'GET' && pathname === '/api/posts') {
    return send(res, 200, posts)
  }

  if (req.method === 'POST' && pathname === '/api/posts') {
    try {
      const { title, subtitle, content, author, date, image } = await readJson(req)
      if (!title || !content || !author || !date) return send(res, 400, { error: 'Missing fields' })
      const post = { id: nextPostId++, title, subtitle, content, author, date, image: image || null, createdAt: new Date().toISOString() }
      posts.push(post)
      return send(res, 201, post)
    } catch {
      return send(res, 400, { error: 'Invalid JSON' })
    }
  }

  if (req.method === 'GET' && pathname.startsWith('/api/posts/')) {
    const id = Number(pathname.split('/')[3])
    const post = posts.find((p) => p.id === id)
    return post ? send(res, 200, post) : send(res, 404, { error: 'Not found' })
  }

  if (req.method === 'PUT' && pathname.startsWith('/api/posts/')) {
    try {
      const id = Number(pathname.split('/')[3])
      const idx = posts.findIndex((p) => p.id === id)
      if (idx === -1) return send(res, 404, { error: 'Not found' })
      const patch = await readJson(req)
      posts[idx] = { ...posts[idx], ...patch }
      return send(res, 200, posts[idx])
    } catch {
      return send(res, 400, { error: 'Invalid JSON' })
    }
  }

  if (req.method === 'DELETE' && pathname.startsWith('/api/posts/')) {
    const id = Number(pathname.split('/')[3])
    const idx = posts.findIndex((p) => p.id === id)
    if (idx === -1) return send(res, 404, { error: 'Not found' })
    posts.splice(idx, 1)
    return send(res, 204)
  }

  send(res, 404, { error: 'Route not found' })
})

server.listen(PORT, () => {
  console.log(`API listening on http://localhost:${PORT}`)
})const http = require('http')
const { parse } = require('url')
const crypto = require('crypto')

const PORT = process.env.PORT || 3000

const users = []
let nextUserId = 1

const posts = []
let nextPostId = 1

function send(res, status, data) {
  const body = data === undefined ? '' : JSON.stringify(data)
  res.writeHead(status, {
    'Content-Type': 'application/json',
    'Access-Control-Allow-Origin': '*',
    'Access-Control-Allow-Methods': 'GET,POST,PUT,DELETE,OPTIONS',
    'Access-Control-Allow-Headers': 'Content-Type,Authorization',
  })
  res.end(body)
}

function readJson(req) {
  return new Promise((resolve, reject) => {
    let data = ''
    req.on('data', (chunk) => (data += chunk))
    req.on('end', () => {
      if (!data) return resolve({})
      try {
        resolve(JSON.parse(data))
      } catch (e) {
        reject(e)
      }
    })
  })
}

function hashPassword(pw) {
  return crypto.createHash('sha256').update(String(pw)).digest('hex')
}

function makeToken() {
  return crypto.randomBytes(24).toString('hex')
}

const server = http.createServer(async (req, res) => {
  const { pathname } = parse(req.url || '', true)

  if (req.method === 'OPTIONS') return send(res, 204)

  // Auth
  if (req.method === 'POST' && pathname === '/api/auth/signup') {
    try {
      const { name, email, password } = await readJson(req)
      if (!name || !email || !password) return send(res, 400, { error: 'Missing fields' })
      if (users.some((u) => u.email === email)) return send(res, 409, { error: 'Email exists' })
      const user = { id: nextUserId++, name, email, passwordHash: hashPassword(password), createdAt: new Date().toISOString() }
      users.push(user)
      return send(res, 201, { id: user.id, name: user.name, email: user.email })
    } catch {
      return send(res, 400, { error: 'Invalid JSON' })
    }
  }

  if (req.method === 'POST' && pathname === '/api/auth/login') {
    try {
      const { email, password } = await readJson(req)
      const user = users.find((u) => u.email === email)
      if (!user || user.passwordHash !== hashPassword(password)) return send(res, 401, { error: 'Invalid credentials' })
      return send(res, 200, { token: makeToken(), user: { id: user.id, name: user.name, email: user.email } })
    } catch {
      return send(res, 400, { error: 'Invalid JSON' })
    }
  }

  if (req.method === 'POST' && pathname === '/api/auth/logout') {
    return send(res, 200, { ok: true })
  }

  // Posts
  if (req.method === 'GET' && pathname === '/api/posts') {
    return send(res, 200, posts)
  }

  if (req.method === 'POST' && pathname === '/api/posts') {
    try {
      const { title, subtitle, content, author, date, image } = await readJson(req)
      if (!title || !content || !author || !date) return send(res, 400, { error: 'Missing fields' })
      const post = { id: nextPostId++, title, subtitle, content, author, date, image: image || null, createdAt: new Date().toISOString() }
      posts.push(post)
      return send(res, 201, post)
    } catch {
      return send(res, 400, { error: 'Invalid JSON' })
    }
  }

  if (req.method === 'GET' && pathname.startsWith('/api/posts/')) {
    const id = Number(pathname.split('/')[3])
    const post = posts.find((p) => p.id === id)
    return post ? send(res, 200, post) : send(res, 404, { error: 'Not found' })
  }

  if (req.method === 'PUT' && pathname.startsWith('/api/posts/')) {
    try {
      const id = Number(pathname.split('/')[3])
      const idx = posts.findIndex((p) => p.id === id)
      if (idx === -1) return send(res, 404, { error: 'Not found' })
      const patch = await readJson(req)
      posts[idx] = { ...posts[idx], ...patch }
      return send(res, 200, posts[idx])
    } catch {
      return send(res, 400, { error: 'Invalid JSON' })
    }
  }

  if (req.method === 'DELETE' && pathname.startsWith('/api/posts/')) {
    const id = Number(pathname.split('/')[3])
    const idx = posts.findIndex((p) => p.id === id)
    if (idx === -1) return send(res, 404, { error: 'Not found' })
    posts.splice(idx, 1)
    return send(res, 204)
  }

  send(res, 404, { error: 'Route not found' })
})

server.listen(PORT, () => {
  console.log(`API listening on http://localhost:${PORT}`)
})     })
      } catch {
        setPost(undefined)
      }
    })()
  }, [id])

  const updateForm = (e) => setForm({ ...form, [e.target.name]: e.target.value })

  const save = async () => {
    try {
      const res = await fetch(`/api/posts/${id}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(form),
      })
      if (res.ok) {
        const updated = await res.json()
        setPost(updated)
        setEditing(false)
      }
    } catch {}
  }

  const remove = async () => {
    try {
      await fetch(`/api/posts/${id}`, { method: 'DELETE' })
    } finally {
      back()
    }
  }

  const back = () => {
    window.history.pushState({}, '', '/welcome')
    window.dispatchEvent(new PopStateEvent('popstate'))
  }

  if (post === undefined) {
    return (
      <main style={{ maxWidth: 800, margin: '2rem auto', padding: '1rem 2rem' }}>
        <p>Post not found.</p>
        <button onClick={back}>Back</button>
      </main>
    )
  }

  if (!post) return null

  return (
    <main style={{ maxWidth: 800, margin: '2rem auto', padding: '1rem 2rem' }}>
      {!editing ? (
        <>
          <header style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'start', gap: '1rem' }}>
            <div>
              <h1 style={{ margin: 0 }}>{post.title || 'Untitled'}</h1>
              {post.subtitle ? <p style={{ marginTop: 8, color: '#aaa' }}>{post.subtitle}</p> : null}
              <p style={{ marginTop: 8, fontSize: 14, color: '#888' }}>
                {post.author ? `By ${post.author}` : ''} {post.date ? `• ${post.date}` : ''}
              </p>
            </div>
            <div>
              <button onClick={() => setEditing(true)} style={{ marginRight: 8 }}>Edit</button>
              <button onClick={remove} style={{ marginRight: 8 }}>Delete</button>
              <button onClick={back}>Back</button>
            </div>
          </header>

          {post.image ? (
            <div style={{ marginTop: 16 }}>
              <img src={post.image} alt="" style={{ maxWidth: '100%', borderRadius: 8 }} />
            </div>
          ) : null}

          {post.content ? (
            <div style={{ marginTop: 16, whiteSpace: 'pre-wrap' }}>{post.content}</div>
          ) : null}
        </>
      ) : (
        <>
          <h1 style={{ margin: 0 }}>Edit Post</h1>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem', marginTop: '1rem' }}>
            <label>
              <div style={{ fontWeight: 600 }}>Title</div>
              <input name="title" value={form.title} onChange={updateForm} />
            </label>
            <label>
              <div style={{ fontWeight: 600 }}>Subtitle</div>
              <input name="subtitle" value={form.subtitle} onChange={updateForm} />
            </label>
            <label>
              <div style={{ fontWeight: 600 }}>Content</div>
              <textarea name="content" rows={8} value={form.content} onChange={updateForm} />
            </label>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '0.75rem' }}>
              <label>
                <div style={{ fontWeight: 600 }}>Author</div>
                <input name="author" value={form.author} onChange={updateForm} />
              </label>
              <label>
                <div style={{ fontWeight: 600 }}>Date</div>
                <input type="date" name="date" value={form.date} onChange={updateForm} />
              </label>
            </div>
            <div>
              <button onClick={save} style={{ marginRight: 8 }}>Save</button>
              <button onClick={() => setEditing(false)} style={{ marginRight: 8 }}>Cancel</button>
              <button onClick={back}>Back</button>
            </div>
          </div>
        </>
      )}
    </main>
  )
}

export default PostDetails