import { useRef, useState } from 'react'
import './CreatePost.css'

function CreatePost() {
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)
  const [form, setForm] = useState({ title: '', subtitle: '', content: '', author: '', date: '' })
  const [image, setImage] = useState(null)
  const fileRef = useRef(null)

  const onChange = (e) => setForm({ ...form, [e.target.name]: e.target.value })

  const handleFile = (file) => {
    if (!file) return
    const reader = new FileReader()
    reader.onload = () => setImage(reader.result)
    reader.readAsDataURL(file)
  }

  const onDrop = (e) => {
    e.preventDefault()
    handleFile(e.dataTransfer.files?.[0])
  }

  const onSubmit = async (e) => {
    e.preventDefault()
    setError('')
    setLoading(true)
    const payload = { ...form, image }
    const token = localStorage.getItem('token') || ''
    try {
      if (!token) {
        setError('You must be logged in to create a post')
        window.history.pushState({}, '', '/login')
        window.dispatchEvent(new PopStateEvent('popstate'))
        return
      }
      const res = await fetch('/api/posts', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify(payload),
      })
      if (!res.ok) {
        const data = await res.json().catch(() => ({}))
        setError(data?.error || 'Failed to create post')
        return
      }
      window.history.pushState({}, '', '/welcome')
      window.dispatchEvent(new PopStateEvent('popstate'))
    } catch {
      setError('Network error')
    } finally {
      setLoading(false)
    }
  }

  return (
    <main className="create">
      <h1 className="create__title">Create Post</h1>
      <form className="create__form" onSubmit={onSubmit}>
        <label className="field">
          <span className="field__label">Title</span>
          <input className="field__input" name="title" value={form.title} onChange={onChange} required />
        </label>
        <label className="field">
          <span className="field__label">Subtitle</span>
          <input className="field__input" name="subtitle" value={form.subtitle} onChange={onChange} />
        </label>
        <label className="field">
          <span className="field__label">Content</span>
          <textarea className="field__textarea" name="content" rows={6} value={form.content} onChange={onChange} required />
        </label>
        <div className="row">
          <label className="field">
            <span className="field__label">Author</span>
            <input className="field__input" name="author" value={form.author} onChange={onChange} required />
          </label>
          <label className="field">
            <span className="field__label">Date</span>
            <input className="field__input" type="date" name="date" value={form.date} onChange={onChange} required />
          </label>
        </div>

        <section className="uploader" onDragOver={(e) => e.preventDefault()} onDrop={onDrop}>
          {image ? (
            <div className="uploader__preview">
              <img src={image} alt="Selected" />
            </div>
          ) : (
            <div className="uploader__prompt">
              <p>Drag and drop an image here, or</p>
              <button type="button" className="btn" onClick={() => fileRef.current?.click()}>Select Image</button>
            </div>
          )}
          <input ref={fileRef} type="file" accept="image/*" hidden onChange={(e) => handleFile(e.target.files?.[0])} />
        </section>

        <div className="create__actions">
          <button className="btn btn--primary" type="submit" disabled={loading}>{loading ? 'Posting…' : 'Post'}</button>
        </div>
        {error ? <p className="form-error">{error}</p> : null}
      </form>
    </main>
  )
}

export default CreatePost