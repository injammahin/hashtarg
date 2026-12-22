import { useEffect, useRef, useState } from 'react'
import Icon from '../components/Icon'
import { useContent, src } from '../content/content'
import { short } from './Bookings'

// A button with a panel below it. Closes on an outside click, on Escape and after a choice.
function Drop({ label, icon, className = '', children }) {
  const [open, set] = useState(false), r = useRef(null)
  useEffect(() => {
    if (!open) return
    const out = e => !r.current?.contains(e.target) && set(false), key = e => e.key === 'Escape' && set(false)
    addEventListener('pointerdown', out); addEventListener('keydown', key)
    return () => { removeEventListener('pointerdown', out); removeEventListener('keydown', key) }
  }, [open])
  return <div className={`tdrop ${className}`} ref={r}><button type="button" className="tbtn" aria-label={label} title={label} aria-expanded={open} onClick={() => set(!open)}>{icon}</button>{open && <div className="tpanel" onClick={e => e.target.closest('button, a') && set(false)}>{children}</div>}</div>
}

export default function TopBar({ pages, list, quotes, go, open, dark, setDark, slim, flip, out, logo }) {
  const { about } = useContent(), [q, setQ] = useState(''), box = useRef(null), find = q.trim().toLowerCase()
  const pend = list.filter(b => b.status === 'pending').sort((a, b) => a.created < b.created ? 1 : -1), fresh = quotes.filter(x => x.status === 'new').reverse(), n = pend.length + fresh.length
  const hits = find ? [...pages.filter(p => p[1].toLowerCase().includes(find)).map(([k, l, i]) => ({ k, l, i, s: 'Page', run: () => go(k) })),
    ...list.filter(b => `${b.name} ${b.email} ${b.id}`.toLowerCase().includes(find)).slice(0, 5).map(b => ({ k: b.id, l: b.name, i: 'call', s: `Booking, ${short(b.start)}`, run: () => open(b.id) })),
    ...quotes.filter(x => `${x.name} ${x.email} ${x.id}`.toLowerCase().includes(find)).slice(0, 5).map(x => ({ k: x.id, l: x.name, i: 'brief', s: 'Quotation request', run: () => go('quotes') }))] : []
  const run = h => { setQ(''); h.run() }
  useEffect(() => { const f = e => { if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') { e.preventDefault(); box.current?.focus() } }; addEventListener('keydown', f); return () => removeEventListener('keydown', f) }, [])
  return (
    <header className="tbar">
      <button type="button" className="tbtn burg" onClick={flip} aria-expanded={!slim} aria-label={slim ? 'Expand the menu' : 'Collapse the menu'} title={slim ? 'Expand the menu' : 'Collapse the menu'}><Icon n="menu" s={20} /></button>
      <span className="tlogo">{logo}</span>
      <div className="tfind"><Icon n="search" s={18} /><input ref={box} type="search" placeholder="Search pages and clients" aria-label="Search pages and clients" value={q} onChange={e => setQ(e.target.value)} onBlur={() => setTimeout(() => setQ(''), 180)} onKeyDown={e => { if (e.key === 'Enter' && hits[0]) run(hits[0]); if (e.key === 'Escape') setQ('') }} /><kbd>Ctrl K</kbd>
        {find && <div className="tpanel">{hits.length ? hits.map(h => <button key={h.k} type="button" onPointerDown={e => { e.preventDefault(); run(h) }}><Icon n={h.i} s={20} /><span><b>{h.l}</b><small>{h.s}</small></span></button>) : <p>No results for “{q}”.</p>}</div>}</div>
      <a className="tbtn tsite" href="/" target="_blank" rel="noreferrer"><Icon n="globe" s={20} /><span>View website</span></a>
      <button type="button" className="tbtn" onClick={() => setDark(!dark)} aria-label={dark ? 'Use light mode' : 'Use dark mode'} title={dark ? 'Use light mode' : 'Use dark mode'}><Icon n={dark ? 'sun' : 'moon'} s={20} /></button>
      <Drop className="tbell" label={n ? `${n} new notifications` : 'Notifications'} icon={<><Icon n="bell" s={20} />{n > 0 && <em>{n > 9 ? '9+' : n}</em>}</>}>
        <h2>Notifications</h2>
        {!n && <p>There are no new requests.</p>}
        {fresh.slice(0, 4).map(x => <button key={x.id} type="button" onClick={() => go('quotes')}><Icon n="brief" s={20} /><span><b>{x.name}</b><small>Quotation request, {x.services.join(', ')}</small></span></button>)}
        {pend.slice(0, 4).map(b => <button key={b.id} type="button" onClick={() => open(b.id)}><Icon n="call" s={20} /><span><b>{b.name}</b><small>Consultation, {short(b.start)}</small></span></button>)}
        {n > 0 && <footer><button type="button" onClick={() => go(pend.length ? 'bookings' : 'quotes')}>View all requests</button></footer>}
      </Drop>
      <Drop className="tme" label="Account" icon={<><img src={src(about.owner) || '/mark.png'} width="36" height="36" alt="" /><span>{about.ownerName || 'Administrator'}</span><Icon n="down" s={14} /></>}>
        <button type="button" onClick={() => go('settings')}><Icon n="sliders" s={20} /><span>Site settings</span></button>
        <button type="button" onClick={out}><Icon n="out" s={20} /><span>Sign out</span></button>
      </Drop>
    </header>
  )
}
