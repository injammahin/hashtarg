import { useSyncExternalStore } from 'react'
import defaults from './defaults'

// CONTENT STORE. Edits from the admin panel are kept in this browser until a backend is connected:
// load the saved JSON from your API into `cur` at start-up, and send it back from persist().
const K = 'hashtarg.content', subs = new Set()
const saved = () => { try { return JSON.parse(localStorage.getItem(K)) || {} } catch { return {} } }
const merge = s => Object.fromEntries(Object.entries(defaults).map(([k, v]) => [k, s[k] === undefined ? v : Array.isArray(v) ? s[k] : { ...v, ...s[k] }]))
let over = saved(), cur = merge(over)
const emit = () => { cur = merge(over); subs.forEach(f => f()) }
const persist = next => { localStorage.setItem(K, JSON.stringify(next)); over = next; emit() } // throws when browser storage is full
window.addEventListener('storage', e => { if (e.key === K) { over = saved(); emit() } })

export const useContent = () => useSyncExternalStore(f => { subs.add(f); return () => subs.delete(f) }, () => cur)
export const saveSection = (k, v) => persist({ ...over, [k]: v })
export const resetSection = k => { const n = { ...over }; delete n[k]; persist(n) }
export const isEdited = k => k in over
export const exportAll = () => JSON.stringify(over, null, 1)
export const importAll = text => { const o = JSON.parse(text); if (!o || typeof o !== 'object' || Array.isArray(o)) throw new Error('bad'); persist(Object.fromEntries(Object.entries(o).filter(([k, v]) => k in defaults && Array.isArray(v) === Array.isArray(defaults[k])))) }
export const original = k => defaults[k]
// Half-size copy of a built-in project image. Uploaded images have only one size.
export const small = i => /^\/photos\/[\w-]+\.webp$/.test(i || '') ? i.replace('/photos/', '/photos/s/') : /^[\w-]+$/.test(i || '') ? `/work/s/${i}.webp` : src(i)
export const src = i => !i ? '' : /^(data:|\/|https?:)/.test(i) ? i : `/work/${i}.webp`
