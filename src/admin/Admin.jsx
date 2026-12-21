import { useEffect, useRef, useState } from 'react'
import { Navigate, useLocation, useNavigate } from 'react-router-dom'
import { motion } from 'framer-motion'
import Icon from '../components/Icon'
import Ribbons from '../components/Ribbons'
import { db, useData } from '../booking/store'
import Dashboard from './Dashboard'
import Quotes from './Quotes'
import TopBar from './TopBar'
import Confirm from './Confirm'
import Content, { guard } from './Content'
import { Bookings, Cal, Hours, Detail } from './Bookings'
import '../booking/booking.css'
import './admin.css'

// PLACEHOLDER SIGN-IN. The check runs in the browser, so it hides the panel but does not secure it.
// When the backend is ready, replace check() with a request to your server and keep the password only there.
const HASH = 'da09c822eb4616bdb1ec58469c4310e688aa64712bceef324c40167ccb58a942', KEY = 'hashtarg.admin'
async function check(email, pw) {
  const b = await crypto.subtle.digest('SHA-256', new TextEncoder().encode(`hashtarg-admin:${email.trim().toLowerCase()}:${pw}`))
  return [...new Uint8Array(b)].map(x => x.toString(16).padStart(2, '0')).join('') === HASH
}
const signedIn = () => (sessionStorage.getItem(KEY) || localStorage.getItem(KEY)) === '1'

const NAV = [
  ['', [['dashboard', 'Dashboard', 'dash']]],
  ['Requests', [['quotes', 'Quotations', 'brief'], ['bookings', 'Bookings', 'list'], ['calendar', 'Calendar', 'call'], ['availability', 'Availability', 'clock']]],
  ['Website content', [['home', 'Home page', 'home'], ['services', 'Services', 'build'], ['portfolio', 'Portfolio', 'image'], ['blog', 'Blog', 'doc'], ['reviews', 'Reviews', 'star'], ['about', 'About and figures', 'user'], ['pages', 'Page headings', 'list'], ['seo', 'Search engines', 'search'], ['legal', 'Legal pages', 'doc'], ['settings', 'Site settings', 'sliders']]],
]
const keep = (k, d) => { try { return localStorage.getItem(k) ?? d } catch { return d } }
const Logo = ({ dark }) => <img src={dark ? '/logo-light.png' : '/logo.png'} width="892" height="210" alt="Hashtarg" className="logo" />
const ALL = NAV.flatMap(g => g[1])

export default function Admin() {
  const [ok, setOk] = useState(signedIn), tab = useLocation().pathname.split('/')[2], nav = useNavigate()
  useEffect(() => {
    const m = Object.assign(document.createElement('meta'), { name: 'robots', content: 'noindex' })
    document.head.append(m); return () => m.remove()
  }, [])
  useEffect(() => { document.title = `${ok ? ALL.find(t => t[0] === tab)?.[1] || 'Admin' : 'Sign in'} | Hashtarg admin`; window.scrollTo(0, 0) }, [tab, ok])
  const [dark, setDark] = useState(() => keep('hashtarg.theme') === 'dark')
  useEffect(() => { document.documentElement.classList.toggle('adark', dark); localStorage.setItem('hashtarg.theme', dark ? 'dark' : 'light'); return () => document.documentElement.classList.remove('adark') }, [dark])
  if (!ok) return <Login dark={dark} done={() => { setOk(true); nav('/admin/dashboard', { replace: true }) }} />
  if (!ALL.some(t => t[0] === tab)) return <Navigate to="/admin/dashboard" replace />
  return <Shell tab={tab} dark={dark} setDark={setDark} go={async t => await guard() && nav('/admin/' + t)} out={async () => { if (!await guard()) return; sessionStorage.removeItem(KEY); localStorage.removeItem(KEY); setOk(false) }} />
}

function Login({ done, dark }) {
  const [f, setF] = useState({ e: '', p: '', keep: false }), [err, setErr] = useState(''), [show, setShow] = useState(false)
  const submit = async e => {
    e.preventDefault(); setErr('')
    try {
      if (!await check(f.e, f.p)) return setErr('The email address or password is incorrect.')
      ;(f.keep ? localStorage : sessionStorage).setItem(KEY, '1'); done()
    } catch { setErr('Sign-in requires a secure address (https or localhost).') }
  }
  return (
    <div className="login"><Ribbons />
      <motion.form onSubmit={submit} initial={{ opacity: 0, y: 26 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: .8, ease: [.16, 1, .3, 1] }}>
        <Logo dark={dark} />
        <div><h1>Sign in</h1><p>Manage bookings and website content.</p></div>
        {err && <p className="err" role="alert">{err}</p>}
        <label>Email<input type="email" required autoComplete="username" value={f.e} onChange={e => setF({ ...f, e: e.target.value })} /></label>
        <label>Password<span className="pw"><input type={show ? 'text' : 'password'} required autoComplete="current-password" value={f.p} onChange={e => setF({ ...f, p: e.target.value })} /><button type="button" onClick={() => setShow(!show)}>{show ? 'Hide' : 'Show'}</button></span></label>
        <label className="keep"><input type="checkbox" checked={f.keep} onChange={e => setF({ ...f, keep: e.target.checked })} />Keep me signed in on this device</label>
        <button className="btn amber">Sign in <Icon n="arrow" s={18} /></button>
        <a href="/">Return to website</a>
      </motion.form></div>
  )
}

function Shell({ tab, go, out, dark, setDark }) {
  const [id, setId] = useState(null), list = useData(db.listBookings, []), quotes = useData(db.listQuotes, []), pend = list.filter(b => b.status === 'pending').length, sel = list.find(b => b.id === id)
  const [slim, setSlim] = useState(() => keep('hashtarg.sidebar') === 'slim'), [tip, setTip] = useState(null), t = useRef(0)
  const flip = () => { const n = !slim; setSlim(n); setTip(null); localStorage.setItem('hashtarg.sidebar', n ? 'slim' : 'full') }
  // While collapsed, each icon shows a label beside it. The label can be clicked as well, so it stays open while the pointer moves across.
  const hide = () => { clearTimeout(t.current); t.current = setTimeout(() => setTip(null), 140) }
  const label = (l, act) => slim ? { onPointerEnter: e => { clearTimeout(t.current); setTip({ l, act, y: e.currentTarget.getBoundingClientRect().top }) }, onPointerLeave: hide, 'aria-label': l } : {}
  const pick = act => () => { setTip(null); act() }
  return (
    <div className={`adm ${slim ? 'slim' : ''}`}><Confirm />
      <nav aria-label="Admin"><Logo dark={dark} /><img src="/mark.png" width="512" height="512" alt="Hashtarg" className="mk" />
        <div className="scroll" data-lenis-prevent onScroll={() => setTip(null)}>{NAV.map(([g, items]) => <div key={g}>{g && <small>{g}</small>}{items.map(([k, l, i]) => <button key={k} aria-current={tab === k ? 'page' : undefined} onClick={pick(() => go(k))} {...label(l, () => go(k))}><Icon n={i} s={22} /><span>{l}</span>{(x => x > 0 && <em aria-label={`${x} new`}>{x}</em>)(k === 'bookings' ? pend : k === 'quotes' ? quotes.filter(x => x.status === 'new').length : 0)}</button>)}</div>)}</div></nav>
      {tip && <button key={tip.l} type="button" tabIndex={-1} className="menutip" style={{ top: tip.y }} onPointerEnter={() => clearTimeout(t.current)} onPointerLeave={hide} onClick={pick(tip.act)}>{tip.l}</button>}
      <div className="col"><TopBar pages={ALL} list={list} quotes={quotes} go={go} open={setId} dark={dark} setDark={setDark} slim={slim} flip={flip} out={out} logo={<Logo dark={dark} />} />
      <main><motion.div key={tab} initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: .5, ease: [.16, 1, .3, 1] }}>
        {tab === 'dashboard' ? <Dashboard list={list} open={setId} go={go} /> : <><h1>{ALL.find(t => t[0] === tab)[1]}</h1>
          {tab === 'quotes' ? <Quotes /> : tab === 'bookings' ? <Bookings list={list} open={setId} /> : tab === 'calendar' ? <Cal list={list} open={setId} /> : tab === 'availability' ? <Hours /> : <Content tab={tab} />}</>}
      </motion.div></main></div>
      {sel && <Detail key={sel.id} b={sel} close={() => setId(null)} />}
    </div>
  )
}
