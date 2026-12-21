import { useCallback, useEffect, useState } from 'react'
import { deliver } from '../lead'

// ---------------------------------------------------------------------------
// DATA LAYER. This is the only file to change when the backend is ready.
// Every function is async: replace each body with a fetch() call to your API.
// Until then, data lives in this browser only (localStorage), so a booking made
// on a visitor's device will NOT appear in the admin panel on yours.
// ---------------------------------------------------------------------------
const B = 'hashtarg.bookings', S = 'hashtarg.settings', Q = 'hashtarg.quotes', EVT = 'hashtarg:change'
const read = (k, d) => { try { return JSON.parse(localStorage.getItem(k)) ?? d } catch { return d } }
const write = (k, v) => { localStorage.setItem(k, JSON.stringify(v)); window.dispatchEvent(new Event(EVT)) }

export const DEFAULTS = { days: [1, 2, 3, 4, 5], start: '10:00', end: '18:00', length: 30, notice: 12, horizon: 60, tz: 'Asia/Dhaka', blocked: [] }

export const db = {
  async listBookings() { return read(B, []) }, // GET /bookings
  async takenSlots() { return read(B, []).filter(b => b.status !== 'cancelled' && !b.sample).map(b => b.start) }, // GET /slots/taken (public: times only)
  async createBooking(data) { // POST /bookings
    const all = read(B, [])
    if (all.some(b => b.start === data.start && b.status !== 'cancelled' && !b.sample)) throw new Error('taken')
    const b = { ...data, id: 'HT-' + Date.now().toString(36).toUpperCase().slice(-6), status: 'pending', note: '', created: new Date().toISOString() }
    await deliver('booking', b)
    write(B, [...read(B, []), b])
    return b
  },
  async updateBooking(id, patch) { write(B, read(B, []).map(b => b.id === id ? { ...b, ...patch } : b)) }, // PATCH /bookings/:id
  async deleteBooking(id) { write(B, read(B, []).filter(b => b.id !== id)) }, // DELETE /bookings/:id
  // Demonstration data for the dashboard. It never blocks real time slots. Remove both functions with the backend.
  async addSamples(cats) {
    const names = ['Amelia Hart', 'Daniel Okafor', 'Sofia Rossi', 'Liam Chen', 'Hannah Vogel', 'Omar Haddad', 'Priya Nair', 'Lucas Martin', 'Emily Stone', 'Noah Berg', 'Chloe Dubois', 'Ryan Walsh'], pick = l => l[Math.floor(Math.random() * l.length)], now = Date.now()
    write(B, [...read(B, []), ...Array.from({ length: 74 }, (_, i) => {
      const ago = i < 10 ? Math.random() * 5 : (i / 74) ** 1.6 * 175, created = now - ago * 864e5, d = new Date(created + (2 + Math.random() * 9) * 864e5)
      if (d.getDay() % 6 === 0) d.setDate(d.getDate() + 2)
      d.setHours(pick([10, 10, 11, 11, 12, 14, 14, 15, 16, 17]), pick([0, 30]), 0, 0)
      const past = +d < now, n = pick(names), x = Math.random()
      return { id: 'SAMPLE-' + (i + 1), sample: true, name: n, email: n.toLowerCase().replace(' ', '.') + '@example.com', company: '', phone: '', details: 'Sample booking for demonstration.', services: [...new Set([pick([...cats, cats[0]]), ...(Math.random() > .75 ? [pick(cats)] : [])])], via: pick(['Google Meet', 'Google Meet', 'Zoom', 'WhatsApp call']), start: d.toISOString(), length: 30, tz: localTz, note: '', created: new Date(created).toISOString(), status: past ? (x > .14 ? 'completed' : 'cancelled') : x > .5 ? 'confirmed' : 'pending' }
    })])
  },
  async removeSamples() { write(B, read(B, []).filter(b => !b.sample)) },
  async listQuotes() { return read(Q, []) }, // GET /quotes
  async createQuote(data) { // POST /quotes
    const q = { ...data, id: 'HQ-' + Date.now().toString(36).toUpperCase().slice(-6), status: 'new', created: new Date().toISOString() }
    await deliver(q.kind || 'quotation', q)
    write(Q, [...read(Q, []), q])
    return q
  },
  async updateQuote(id, patch) { write(Q, read(Q, []).map(q => q.id === id ? { ...q, ...patch } : q)) }, // PATCH /quotes/:id
  async deleteQuote(id) { write(Q, read(Q, []).filter(q => q.id !== id)) }, // DELETE /quotes/:id
  async getSettings() { return { ...DEFAULTS, ...read(S, {}) } }, // GET /settings
  async saveSettings(s) { write(S, s) }, // PUT /settings
}

// Loads with fn() and reloads whenever data changes, in this tab or another.
export function useData(fn, initial) {
  const [v, set] = useState(initial), load = useCallback(() => { fn().then(set) }, [fn])
  useEffect(() => {
    load(); addEventListener(EVT, load); addEventListener('storage', load)
    return () => { removeEventListener(EVT, load); removeEventListener('storage', load) }
  }, [load])
  return v
}

/* ---- dates and time zones ---- */
export const localTz = Intl.DateTimeFormat().resolvedOptions().timeZone || 'UTC'
export const key = d => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`
export const fromKey = k => { const [y, m, d] = k.split('-').map(Number); return new Date(y, m - 1, d) }
export const fmtDate = (iso, tz) => new Date(iso).toLocaleDateString('en-GB', { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric', timeZone: tz })
export const fmtTime = (iso, tz) => new Date(iso).toLocaleTimeString('en-US', { hour: 'numeric', minute: '2-digit', timeZone: tz })
export const tzName = tz => tz.replace(/_/g, ' ').replace('/', ' / ')

const offset = (t, tz) => {
  const p = Object.fromEntries(new Intl.DateTimeFormat('en-US', { timeZone: tz, hourCycle: 'h23', year: 'numeric', month: 'numeric', day: 'numeric', hour: 'numeric', minute: 'numeric', second: 'numeric' }).formatToParts(t).map(x => [x.type, +x.value]))
  return Date.UTC(p.year, p.month - 1, p.day, p.hour, p.minute, p.second) - Math.floor(t / 1000) * 1000
}
const toUtc = (y, m, d, min, tz) => { const g = Date.UTC(y, m, d, 0, min); return g - offset(g - offset(g, tz), tz) }

// Open slots on a visitor's calendar day. Working hours are defined in the studio's time zone, so neighbouring days are checked too.
export function slotsFor(day, s, taken) {
  const out = [], min = Date.now() + s.notice * 36e5, max = Date.now() + s.horizon * 864e5
  const m = t => { const [h, x] = t.split(':').map(Number); return h * 60 + x }, used = new Set(taken)
  for (const o of [-1, 0, 1]) {
    const d = new Date(day.getFullYear(), day.getMonth(), day.getDate() + o)
    if (!s.days.includes(d.getDay()) || s.blocked.includes(key(d))) continue
    for (let t = m(s.start); t + s.length <= m(s.end); t += s.length) {
      const u = toUtc(d.getFullYear(), d.getMonth(), d.getDate(), t, s.tz)
      if (u < min || u > max || key(new Date(u)) !== key(day)) continue
      const iso = new Date(u).toISOString()
      if (!used.has(iso)) out.push(iso)
    }
  }
  return out.sort()
}

export function downloadIcs(b) {
  const f = d => new Date(d).toISOString().replace(/[-:]|\.\d{3}/g, '')
  const ics = ['BEGIN:VCALENDAR', 'VERSION:2.0', 'PRODID:-//Hashtarg//Consultation//EN', 'BEGIN:VEVENT', `UID:${b.id}@hashtarg.com`, `DTSTAMP:${f(b.created)}`, `DTSTART:${f(b.start)}`, `DTEND:${f(+new Date(b.start) + b.length * 6e4)}`, 'SUMMARY:Consultation with Hashtarg', `DESCRIPTION:Reference ${b.id}. Meeting by ${b.via}.`, 'END:VEVENT', 'END:VCALENDAR'].join('\r\n')
  const a = document.createElement('a'); a.href = URL.createObjectURL(new Blob([ics], { type: 'text/calendar' })); a.download = `hashtarg-${b.id}.ics`; a.click()
  setTimeout(() => URL.revokeObjectURL(a.href), 1000)
}
