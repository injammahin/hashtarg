import { useState } from 'react'
import Icon from '../components/Icon'
import { key } from './store'

const WD = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun']
// Month grid shared by the booking page and the admin calendar. cell(date, key) returns { off, on, body, label }.
export default function Month({ cell, onPick, min, max, start }) {
  const [m, setM] = useState(() => { const d = start || new Date(); return new Date(d.getFullYear(), d.getMonth(), 1) })
  const n = new Date(m.getFullYear(), m.getMonth() + 1, 0).getDate(), pad = (m.getDay() + 6) % 7, today = key(new Date())
  const go = d => setM(new Date(m.getFullYear(), m.getMonth() + d, 1))
  const at = m.getFullYear() * 12 + m.getMonth(), lim = d => d.getFullYear() * 12 + d.getMonth()
  return (
    <div className="month">
      <header><b aria-live="polite">{m.toLocaleDateString('en-GB', { month: 'long', year: 'numeric' })}</b>
        <button type="button" className="sq flip" onClick={() => go(-1)} disabled={min && at <= lim(min)} aria-label="Previous month"><Icon n="arrow" s={18} /></button>
        <button type="button" className="sq" onClick={() => go(1)} disabled={max && at >= lim(max)} aria-label="Next month"><Icon n="arrow" s={18} /></button></header>
      <div className="days">{WD.map(d => <small key={d}>{d}</small>)}{Array.from({ length: pad }, (_, i) => <span key={'p' + i} />)}
        {Array.from({ length: n }, (_, i) => {
          const d = new Date(m.getFullYear(), m.getMonth(), i + 1), k = key(d), c = cell(d, k)
          return <button type="button" key={k} disabled={c.off} aria-pressed={!!c.on} aria-label={d.toLocaleDateString('en-GB', { weekday: 'long', day: 'numeric', month: 'long' }) + (c.label ? ', ' + c.label : '')} className={k === today ? 'today' : ''} onClick={() => onPick(d, k)}><b>{i + 1}</b>{c.body}</button>
        })}</div>
    </div>
  )
}
