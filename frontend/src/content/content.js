import { useSyncExternalStore } from 'react'
import defaults from './defaults'
import { api, ORIGIN } from '../api'
import { setPublished } from './md'

// CONTENT STORE. The website content comes from the database through the API. The last copy is kept in the browser,
// so a page can still be shown when the API is slow or unreachable. Without a copy, the original content is used.
const R = 'hashtarg.remote', subs = new Set()
const read = k => { try { return JSON.parse(localStorage.getItem(k)) || {} } catch { return {} } }
const known = o => Object.fromEntries(Object.entries(o || {}).filter(([k, v]) => k in defaults && v && typeof v === 'object' && Array.isArray(v) === Array.isArray(defaults[k])))
let remote = known(read(R)), cur = {}, state = 'wait'

// Parts that did not change keep their identity, so unsaved edits elsewhere in the admin panel are left alone.
// On the public pages, articles dated in the future are drafts and stay hidden until their date. The admin panel sees them all.
const due = l => { if (location.pathname.startsWith('/admin')) return l; const today = new Date().toLocaleDateString('en-CA'), on = l.filter(p => p.d <= today); setPublished(on.map(p => p.slug)); return on }
// Article texts load one at a time, when the article is opened (got), and are added to the list.
const got = {}
try { const e = document.getElementById('post-data'), p = e && JSON.parse(e.textContent); if (p?.slug) got[p.slug] = p } catch { /* no article on this page */ } // written into each article page by the build
const build = () => Object.fromEntries(Object.entries(defaults).map(([k, d]) => {
  const x = remote[k], v0 = !x ? d : Array.isArray(d) ? x : { ...d, ...x }, v = k === 'posts' ? due(v0).map(p => got[p.slug] ? { ...p, ...got[p.slug] } : p) : v0
  return [k, cur[k] && JSON.stringify(cur[k]) === JSON.stringify(v) ? cur[k] : v]
}))
const emit = () => { cur = build(); subs.forEach(f => f()) }
cur = build()
addEventListener('storage', e => { if (e.key === R) { remote = known(read(R)); emit() } })

const take = d => {
  const next = known(d)
  if (!next.services?.length) throw new Error('The server sent incomplete content.')
  remote = next; state = 'ok'
  try { localStorage.setItem(R, JSON.stringify(remote)) } catch { /* storage blocked or full */ }
  emit()
}
export const loadAll = () => api('admin/content', { timeout: 15000 }).then(take) // the admin panel: scheduled articles included
export const load = () => api('content', { timeout: 8000 }).then(take).catch(e => { if (state !== 'ok') state = 'fail'; subs.forEach(f => f()); throw e })
export const loaded = load().catch(() => {})

const watch = f => { subs.add(f); return () => subs.delete(f) }
export const useContent = () => useSyncExternalStore(watch, () => cur)
export const useStatus = () => useSyncExternalStore(watch, () => state) // wait, ok or fail
export const current = k => cur[k]

const asked = {}
export const loadPost = slug => asked[slug] ??= api('content/posts/' + slug, { timeout: 10000 }).then(p => { got[slug] = p; emit() }).catch(e => { delete asked[slug]; throw e })

// The original articles with their full text, for the admin panel and for an article page while the server cannot be reached.
let full
export const fullPosts = () => full ??= import('./posts.js?full').then(m => { defaults.posts = m.default; emit() })

export const saveSection = async (k, v) => take(await api('admin/content/' + k, { method: 'PUT', body: { data: v } }))

// Restores and compares only the fields that are shown on the current screen. Lists are handled as a whole.
const part = (o, keys) => Array.isArray(o) || !keys ? o : Object.fromEntries(keys.filter(k => k in o).map(k => [k, o[k]]))
export const resetSection = (k, keys) => saveSection(k, Array.isArray(defaults[k]) ? defaults[k] : { ...cur[k], ...part(defaults[k], keys) })
const plain = v => Array.isArray(v) ? v.map(plain) : v && typeof v === 'object' ? Object.fromEntries(Object.keys(v).sort().filter(k => k !== 'id' && v[k] !== '' && v[k] != null && v[k] !== false && !(Array.isArray(v[k]) && !v[k].length)).map(k => [k, plain(v[k])])) : v
export const isEdited = (k, keys) => JSON.stringify(plain(part(cur[k], keys))) !== JSON.stringify(plain(part(defaults[k], keys)))

export const exportAll = () => JSON.stringify(cur, null, 1)
export async function importAll(text) {
  let o; try { o = JSON.parse(text) } catch { o = null }
  const all = known(o), { services, ...rest } = all
  if (!Object.keys(all).length) throw new Error('This file is not a valid content backup.')
  if (services) {
    // A service cannot be removed while projects use it, so extra ones go last, after the projects were replaced.
    const extra = cur.services.filter(s => !services.some(x => x.id === s.id || x.path === s.path))
    await saveSection('services', [...services, ...extra])
    if (rest.work) await saveSection('work', rest.work)
    if (extra.length) await saveSection('services', services)
  } else if (rest.work) await saveSection('work', rest.work)
  for (const k in rest) if (k !== 'work') await saveSection(k, rest[k])
}

// Uploaded pictures and built-in ones both have a smaller copy for lists and phones.
const UP = /^\/storage\/uploads\/(?=[\w-]+\.\w+$)/
export const src = i => !i ? '' : i.startsWith('/storage/') ? ORIGIN + i : /^(data:|\/|https?:)/.test(i) ? i : `/work/${i}.webp`
export const small = i => UP.test(i || '') ? ORIGIN + i.replace(UP, '/storage/uploads/s/') : /^\/(photos|work)\/[\w-]+\.webp$/.test(i || '') ? i.replace(/^\/(photos|work)\//, '/$1/s/') : /^[\w-]+$/.test(i || '') ? `/work/s/${i}.webp` : src(i)
