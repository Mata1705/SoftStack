import { useEffect, useState } from 'react'

function PostDetailsPage({ id }) {
  const [post, setPost] = useState(null)
  const [editing, setEditing] = useState(false)
  const [form, setForm] = useState({ title: '', subtitle: '', content: '', author: '', date: '' })
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  useEffect(() => {
    (async () => {
      if (!id) {
        setPost(undefined)
        setLoading(false)
        return
      }
      try {
        setLoading(true)
        setError('')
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
        })
      } catch (e) {
        setError(e?.message || 'Failed to load')
        setPost(undefined)
      } finally {
        setLoading(false)
      }
    })()
  }, [id])

  const updateForm = (e) => setForm({ ...form, [e.target.name]: e.target.value })

  const back = () => {
    window.history.pushState({}, '', '/welcome')
    window.dispatchEvent(new PopStateEvent('popstate'))
  }

  const save = async () => {
    try {
      setError('')
      const token = localStorage.getItem('token') || ''
      const res = await fetch(`/api/posts/${id}`, {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
          ...(token ? { Authorization: `Bearer ${token}` } : {}),
        },
        body: JSON.stringify(form),
      })
      if (!res.ok) throw new Error('Failed to save')
      const updated = await res.json()
      setPost(updated)
      setEditing(false)
    } catch (e) {
      setError(e?.message || 'Failed to save')
    }
  }

  const remove = async () => {
    try {
      const token = localStorage.getItem('token') || ''
      await fetch(`/api/posts/${id}`, {
        method: 'DELETE',
        headers: {
          ...(token ? { Authorization: `Bearer ${token}` } : {}),
        },
      })
    } finally {
      back()
    }
  }

  if (loading) {
    return (
      <main style={{ maxWidth: 800, margin: '2rem auto', padding: '1rem 2rem' }}>
        <p>Loading…</p>
      </main>
    )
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
    <main style={{ maxWidth: 1200, margin: '2rem auto', padding: '1rem 2rem', position: 'relative' }}>
      <button onClick={back} style={{ position: 'absolute', right: 16, top: 16, backgroundColor: '#8B5CF6', borderColor: '#8B5CF6', color: '#FFFFFF' }}>Back</button>
      {error ? <p style={{ color: '#f55' }}>{error}</p> : null}

      {!editing ? (
        <>
          <header style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'start', gap: '1rem' }}>
            <div>
              <h1 style={{ margin: 0 }}>{post.title || 'Untitled'}</h1>
              {post.subtitle ? <p style={{ marginTop: 8, color: '#9CA3AF' }}>{post.subtitle}</p> : null}
              <p style={{ marginTop: 8, fontSize: 14, color: '#9CA3AF' }}>
                {post.author?.username ? `By ${post.author.username}` : ''} {post.date ? `• ${post.date}` : ''}
              </p>
            </div>
          </header>

          {post.imageUrl ? (
            <div style={{ marginTop: 16 }}>
              <img src={post.imageUrl} alt="" style={{ maxWidth: '100%', borderRadius: 12 }} />
            </div>
          ) : null}

          {post.content ? (
            <div style={{ marginTop: 16, whiteSpace: 'pre-wrap' }}>{post.content}</div>
          ) : null}

          <div style={{ marginTop: 24 }}>
            <button onClick={() => setEditing(true)} style={{ marginRight: 8, backgroundColor: '#8B5CF6', borderColor: '#8B5CF6', color: '#FFFFFF' }}>Edit</button>
            <button onClick={remove} style={{ marginRight: 8, backgroundColor: '#111827', borderColor: '#8B5CF6', color: '#FFFFFF' }}>Delete</button>
          </div>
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
              <button onClick={save} style={{ marginRight: 8, backgroundColor: '#8B5CF6', borderColor: '#8B5CF6', color: '#FFFFFF' }}>Save</button>
              <button onClick={() => setEditing(false)} style={{ marginRight: 8 }}>Cancel</button>
            </div>
          </div>
        </>
      )}
    </main>
  )
}

export default PostDetailsPage