// The website's own visitor log (Admin > Visitors). Cookieless: a visit is a random number kept by this browser tab, and no personal detail is sent.
import { ORIGIN } from './api'
import { visit } from './lead'

const URL_ = ORIGIN + '/api/track', off = typeof navigator === 'undefined' || navigator.webdriver
// A browser where the admin has signed in is never counted, even after signing out.
export const MINE = 'hashtarg.admin'
const mine = () => { try { return localStorage.getItem(MINE) === '1' } catch { return false } }
let sid = '', cur = null, shown = 0, seen = 0, deep = 0, last = ''

const id = () => {
  if (sid) return sid
  try { sid = sessionStorage.getItem('hashtarg.vid') || '' } catch { /* storage blocked */ }
  if (!sid) { sid = (crypto.randomUUID?.() || Math.random().toString(36).slice(2) + Date.now().toString(36)).replace(/[^a-z0-9]/gi, '').slice(0, 24); try { sessionStorage.setItem('hashtarg.vid', sid) } catch { /* storage blocked */ } }
  return sid
}
const beacon = d => { const b = JSON.stringify({ s: id(), ...d }); if (!navigator.sendBeacon?.(URL_, new Blob([b], { type: 'application/json' }))) fetch(URL_, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: b, keepalive: true }).catch(() => {}) }
const secs = () => Math.round((seen + (shown ? Date.now() - shown : 0)) / 1000)
const ping = () => { if (cur) beacon({ k: 'p', id: cur.id, p: cur.p, sec: secs(), sc: deep }) }
const scroll = () => { const h = document.documentElement, max = h.scrollHeight - innerHeight; deep = Math.max(deep, max > 0 ? Math.min(100, Math.round(scrollY / max * 100)) : 100) }

// A visit is only counted once a person is clearly there: a tap, scroll wheel, mouse move or key press, or the page
// staying open and visible for 10 seconds. Robots that load a page and leave at once are not counted.
const HUMAN = 'hashtarg.h'
let human = (() => { try { return sessionStorage.getItem(HUMAN) === '1' } catch { return false } })(), pend = ''
const send = async p => {
  const v = visit()
  try {
    const r = await fetch(URL_, { method: 'POST', headers: { 'Content-Type': 'application/json', Accept: 'application/json' }, body: JSON.stringify({ k: 'v', s: id(), p, f: v.from, tz: Intl.DateTimeFormat().resolvedOptions().timeZone, l: navigator.language, w: innerWidth }), keepalive: true })
    if (r.ok && last === p) cur = { id: (await r.json()).id, p }
  } catch { /* the log is optional */ }
}
const SIGNS = ['pointerdown', 'touchstart', 'wheel', 'keydown', 'mousemove']
const real = () => {
  if (human) return
  human = true; try { sessionStorage.setItem(HUMAN, '1') } catch { /* storage blocked */ }
  SIGNS.forEach(e => removeEventListener(e, real, true))
  if (pend && pend === last) send(pend)
  pend = ''
}

// Called on every page change.
export function view(p) {
  if (off || mine() || p === last || p.startsWith('/admin')) return
  ping(); last = p; seen = 0; shown = document.hidden ? 0 : Date.now(); deep = 0; cur = null
  if (human) send(p); else pend = p
}

// An action, such as a lead sent or a click on WhatsApp.
export const act = (n, x = '') => { if (!off && !mine() && !location.pathname.startsWith('/admin')) beacon({ k: 'e', p: location.pathname, n, x: String(x).slice(0, 200) }) }

export function startVisits() {
  if (off) return
  if (!human) {
    SIGNS.forEach(e => addEventListener(e, real, { capture: true, passive: true }))
    const t = setInterval(() => { if (human) clearInterval(t); else if (secs() >= 10) real() }, 1000)
  }
  addEventListener('scroll', scroll, { passive: true })
  document.addEventListener('visibilitychange', () => { if (document.hidden) { seen += shown ? Date.now() - shown : 0; shown = 0; ping() } else shown = Date.now() })
  addEventListener('pagehide', ping)
  setInterval(() => { if (!document.hidden) ping() }, 15000)
  // Clicks that show interest.
  document.addEventListener('click', e => {
    const a = e.target.closest?.('a[href]'); if (!a) return
    const h = a.getAttribute('href')
    const n = /wa\.me|whatsapp/i.test(h) ? 'whatsapp' : h.startsWith('mailto:') ? 'email' : h.startsWith('tel:') ? 'phone' : h.startsWith('/get-a-quote') ? 'quote_click' : h.startsWith('/book') ? 'booking_click'
      : /linkedin|facebook|instagram|twitter|x\.com/i.test(h) ? 'social' : /^https?:/.test(h) && !h.includes(location.host) ? 'outbound' : ''
    if (n) act(n, (a.textContent || '').trim().slice(0, 60) + ' > ' + h)
  }, true)
}
