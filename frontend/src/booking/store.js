import { useCallback, useEffect, useState } from 'react'
import { api } from '../api'
import { deliver } from '../lead'

// Bookings, quotations and enquiries. They are stored in the database through the API (see backend/routes/api.php).
const EVT = 'hashtarg:change', X = 'hashtarg.samples'
export const refresh = () => window.dispatchEvent(new Event(EVT))
const once = f => { let p; return () => p ||= f().finally(() => { p = null }) } // several parts of a page share one request
const requests = once(() => api('admin/requests')), availability = once(() => api('availability', { open: true }))
const done = async p => { const r = await p; refresh(); return r }
const read = k => { try { return JSON.parse(localStorage.getItem(k)) || [] } catch { return [] } }
const samples = l => { try { localStorage.setItem(X, JSON.stringify(l)) } catch { /* storage blocked */ } refresh() }
const isSample = id => String(id).startsWith('SAMPLE-')

export const DEFAULTS = { days: [1, 2, 3, 4, 5], start: '10:00', end: '18:00', length: 30, notice: 12, horizon: 60, tz: 'Asia/Dhaka', blocked: [] }

export const db = {
  // Public
  getAvailability: availability, // { settings, taken: [[start, minutes]] }
  async createBooking(data) { const b = await done(api('bookings', { method: 'POST', body: data, open: true })); deliver('booking', b); return b }, // fails with status 409 when the time is gone
  async createQuote(data) { const q = await api('quotes', { method: 'POST', body: data, open: true }); deliver(data.kind || 'quotation', { ...data, ...q }); return q },

  // Admin
  async listBookings() { return [...(await requests()).bookings, ...read(X)] },
  async listQuotes() { return (await requests()).quotes },
  async updateBooking(id, patch) { return isSample(id) ? samples(read(X).map(b => b.id === id ? { ...b, ...patch } : b)) : done(api('admin/bookings/' + id, { method: 'PATCH', body: patch })) },
  async deleteBooking(id) { return isSample(id) ? samples(read(X).filter(b => b.id !== id)) : done(api('admin/bookings/' + id, { method: 'DELETE' })) },
  async updateQuote(id, patch) { return done(api('admin/quotes/' + id, { method: 'PATCH', body: patch })) },
  async deleteQuote(id) { return done(api('admin/quotes/' + id, { method: 'DELETE' })) },
  async getSettings() { return (await availability()).settings },
  async saveSettings(s) { return done(api('admin/availability', { method: 'PUT', body: s })) },

  // Demonstration data for the dashboard. It stays in this browser and is never mixed into the database.
  addSamples(cats) {
    const names = ['Amelia Hart', 'Daniel Okafor', 'Sofia Rossi', 'Liam Chen', 'Hannah Vogel', 'Omar Haddad', 'Priya Nair', 'Lucas Martin', 'Emily Stone', 'Noah Berg', 'Chloe Dubois', 'Ryan Walsh'], pick = l => l[Math.floor(Math.random() * l.length)], now = Date.now()
    samples(Array.from({ length: 74 }, (_, i) => {
      const ago = i < 10 ? Math.random() * 5 : (i / 74) ** 1.6 * 175, created = now - ago * 864e5, d = new Date(created + (2 + Math.random() * 9) * 864e5)
      if (d.getDay() % 6 === 0) d.setDate(d.getDate() + 2)
      d.setHours(pick([10, 10, 11, 11, 12, 14, 14, 15, 16, 17]), pick([0, 30]), 0, 0)
      const past = +d < now, n = pick(names), x = Math.random()
      return { id: 'SAMPLE-' + (i + 1), sample: true, name: n, email: n.toLowerCase().replace(' ', '.') + '@example.com', company: '', phone: '', details: 'Sample booking for demonstration.', services: [...new Set([pick([...cats, cats[0]]), ...(Math.random() > .75 ? [pick(cats)] : [])])], via: pick(['Google Meet', 'Google Meet', 'Zoom', 'WhatsApp call']), start: d.toISOString(), length: 30, tz: localTz, note: '', created: new Date(created).toISOString(), status: past ? (x > .14 ? 'completed' : 'cancelled') : x > .5 ? 'confirmed' : 'pending' }
    }))
  },
  removeSamples() { samples([]) },
}

// Loads with fn() and reloads whenever data changes, in this tab or another. Returns the value and the last error.
export function useLoad(fn, initial) {
  const [v, set] = useState(initial), [err, setErr] = useState(null)
  const load = useCallback(() => { fn().then(x => { set(x); setErr(null) }, setErr) }, [fn])
  useEffect(() => {
    load(); addEventListener(EVT, load); addEventListener('storage', load)
    return () => { removeEventListener(EVT, load); removeEventListener('storage', load) }
  }, [load])
  return [v, err]
}
export const useData = (fn, initial) => useLoad(fn, initial)[0]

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
  const m = t => { const [h, x] = t.split(':').map(Number); return h * 60 + x }, busy = taken.map(([a, n]) => [+new Date(a), +new Date(a) + n * 6e4])
  for (const o of [-1, 0, 1]) {
    const d = new Date(day.getFullYear(), day.getMonth(), day.getDate() + o)
    if (!s.days.includes(d.getDay()) || s.blocked.includes(key(d))) continue
    for (let t = m(s.start); t + s.length <= m(s.end); t += s.length) {
      const u = toUtc(d.getFullYear(), d.getMonth(), d.getDate(), t, s.tz)
      if (u < min || u > max || key(new Date(u)) !== key(day)) continue
      if (!busy.some(([a, z]) => u < z && u + s.length * 6e4 > a)) out.push(new Date(u).toISOString())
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
