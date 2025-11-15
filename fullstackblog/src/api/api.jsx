const API_BASE = '/api'
const TOKEN_KEY = 'token'

function getToken() {
  return localStorage.getItem(TOKEN_KEY) || ''
}

function setToken(token) {
  if (token) localStorage.setItem(TOKEN_KEY, token)
}

function clearToken() {
  localStorage.removeItem(TOKEN_KEY)
}

async function request(path, { method = 'GET', headers = {}, body, auth = true } = {}) {
  const init = { method, headers: { ...headers } }
  if (auth) {
    const t = getToken()
    if (t) init.headers.Authorization = `Bearer ${t}`
  }
  if (body !== undefined) {
    init.headers['Content-Type'] = 'application/json'
    init.body = JSON.stringify(body)
  }
  const res = await fetch(`${API_BASE}${path}`, init)
  if (res.status === 204) return null
  const text = await res.text()
  let data = null
  try { data = text ? JSON.parse(text) : null } catch { data = text }
  if (!res.ok) {
    const msg = data && data.error ? data.error : `HTTP ${res.status}`
    throw new Error(msg)
  }
  return data
}

async function signup({ name, email, password }) {
  return request('/auth/signup', { method: 'POST', body: { name, email, password }, auth: false })
}

async function login({ email, password }) {
  const data = await request('/auth/login', { method: 'POST', body: { email, password }, auth: false })
  if (data?.token) setToken(data.token)
  return data
}

async function logout() {
  try { await request('/auth/logout', { method: 'POST' }) } finally { clearToken() }
}

async function getPosts() {
  return request('/posts', { method: 'GET' })
}

async function getPost(id) {
  return request(`/posts/${id}`, { method: 'GET' })
}

async function createPost(payload) {
  return request('/posts', { method: 'POST', body: payload })
}

async function updatePost(id, payload) {
  return request(`/posts/${id}`, { method: 'PUT', body: payload })
}

async function deletePost(id) {
  return request(`/posts/${id}`, { method: 'DELETE' })
}

export const api = {
  getToken,
  setToken,
  clearToken,
  request,
  signup,
  login,
  logout,
  getPosts,
  getPost,
  createPost,
  updatePost,
  deletePost,
}

export {
  getToken,
  setToken,
  clearToken,
  request,
  signup,
  login,
  logout,
  getPosts,
  getPost,
  createPost,
  updatePost,
  deletePost,
}

export default api