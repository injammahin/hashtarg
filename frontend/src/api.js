// Talks to the Laravel backend. The session is kept in a cookie that scripts cannot read, so nothing secret is stored here.
// Leave VITE_API_URL empty when the website and the API share one address (recommended). The Vite server forwards /api on its own.
export const ORIGIN = (import.meta.env.VITE_API_URL || '').replace(/\/+$/, '')
const token = () => decodeURIComponent(document.cookie.match(/(?:^|; )XSRF-TOKEN=([^;]+)/)?.[1] || '')
const DOWN = 'The server cannot be reached. Please check that it is running and try again.'

const send = async (url, init, ms) => {
  try { return await fetch(ORIGIN + url, { credentials: 'include', signal: AbortSignal.timeout(ms), ...init }) } catch { throw Object.assign(new Error(DOWN), { down: true }) }
}

// `open` marks public requests, which need no session. Throws an Error with a message for the reader. `field` names the value that was refused, `status` is the HTTP status.
export async function api(path, { method = 'GET', body, form, quiet, open, timeout = 30000 } = {}) {
  const write = method !== 'GET' && !open, cookie = () => send('/sanctum/csrf-cookie', { headers: { Accept: 'application/json' } }, timeout)
  const go = () => send('/api/' + path, { method, body: form || (body && JSON.stringify(body)), headers: { Accept: 'application/json', ...(body && { 'Content-Type': 'application/json' }), ...(write && { 'X-XSRF-TOKEN': token() }) } }, timeout)
  if (write && !token()) await cookie()
  let r = await go()
  if (r.status === 419) { await cookie(); r = await go() } // the security token had expired
  if (r.status === 204) return null
  const d = await r.json().catch(() => null)
  if (r.ok && d) return d
  if (r.status === 401 && !quiet) dispatchEvent(new Event('hashtarg:signout'))
  const [field, list] = Object.entries(d?.errors || {})[0] || []
  const text = list?.[0] || { 401: 'Please sign in again to continue.', 413: 'This file is too large.', 429: 'Too many attempts. Please wait a minute and try again.' }[r.status] || (r.status >= 500 || r.ok ? DOWN : d?.message) || DOWN
  throw Object.assign(new Error(text), { status: r.status, field })
}
