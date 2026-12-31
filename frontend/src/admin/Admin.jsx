import { useEffect, useRef, useState } from 'react'
import { fullPosts, loadAll } from '../content/content'
import { Navigate, useLocation, useNavigate } from 'react-router-dom'
import { motion } from 'framer-motion'
import Icon from '../components/Icon'
import Ribbons from '../components/Ribbons'
import { db, useLoad, refresh } from '../booking/store'
import { api } from '../api'
import Dashboard from './Dashboard'
import Visitors from './Visitors'
import VisitLog from './VisitLog'
import Quotes from './Quotes'
import TopBar from './TopBar'
import Confirm, { ask } from './Confirm'
import Content, { guard } from './Content'
import { Bookings, Cal, Hours, Detail } from './Bookings'
import '../booking/booking.css'
import './admin.css'

const NAV = [
  ['', [['dashboard', 'Dashboard', 'dash'], ['visitors', 'Visitors', 'eye'], ['visit-log', 'Visit log', 'clock']]],
  ['Requests', [['quotes', 'Quotations', 'brief'], ['bookings', 'Bookings', 'list'], ['calendar', 'Calendar', 'call'], ['availability', 'Availability', 'clock']]],
  ['Website content', [['home', 'Home page', 'home'], ['services', 'Services', 'build'], ['portfolio', 'Portfolio', 'image'], ['blog', 'Blog', 'doc'], ['reviews', 'Reviews', 'star'], ['about', 'About and figures', 'user'], ['pages', 'Page headings', 'list'], ['seo', 'Search engines', 'search'], ['legal', 'Legal pages', 'doc'], ['settings', 'Site settings', 'sliders']]],
]
// A short description under each page title, and where the page appears on the website.
const INFO = {
  dashboard: ['An overview of requests, bookings and published content.'],
  visitors: ['Who is on the website, how they found it, what they read and where they left.', '/'],
  'visit-log': ['Every visit, newest first. Open a visit to see each page the visitor read, in order.', '/'],
  quotes: ['Quotation requests and enquiries sent from the website. Update the status as you reply.', '/get-a-quote'],
  bookings: ['Consultation requests. Open a booking to confirm, complete or cancel it.', '/book'],
  calendar: ['Booked consultations by date. Select a day to see its appointments.', '/book'],
  availability: ['Working days, hours and dates on which clients can book a consultation.', '/book'],
  home: ['Texts, figures and sections shown on the home page.', '/'],
  services: ['Add, edit and reorder services. Each service has its own page on the website.', '/services'],
  portfolio: ['Projects shown on the portfolio page and featured on the home page.', '/portfolio'],
  blog: ['Articles shown on the blog. The first article is the lead story.', '/blog'],
  reviews: ['Client reviews and the rating summary shown across the website.', '/'],
  about: ['The About page, company figures and working process.', '/about'],
  pages: ['Headings and introductions at the top of each page.', '/services'],
  seo: ['Titles and descriptions that search engines show for each page.', '/'],
  legal: ['The privacy policy and the terms and conditions.', '/privacy-policy'],
  settings: ['Contact details, footer texts, your password and content backups.', '/contact'],
}
const keep = (k, d) => { try { return localStorage.getItem(k) ?? d } catch { return d } }
const Logo = ({ dark }) => <img src={dark ? '/logo-light.png' : '/logo.png'} width="892" height="210" alt="Hashtarg" className="logo" />
const ALL = NAV.flatMap(g => g[1]), REQ = ['dashboard', 'quotes', 'bookings', 'calendar']

// The server decides who is signed in. `user` is undefined while it is being asked, and null when nobody is.
export default function Admin() {
  const [user, setUser] = useState(), [ended, setEnded] = useState(false), ok = !!user, tab = useLocation().pathname.split('/')[2], nav = useNavigate()
  useEffect(() => { fullPosts() }, [])
  useEffect(() => { if (user) { loadAll().catch(() => {}); try { localStorage.setItem('hashtarg.admin', '1') } catch { /* storage blocked */ } } }, [user])
  useEffect(() => {
    const m = Object.assign(document.createElement('meta'), { name: 'robots', content: 'noindex' })
    document.head.append(m); return () => m.remove()
  }, [])
  useEffect(() => {
    api('admin/me', { quiet: true, timeout: 10000 }).then(setUser, () => setUser(null))
    const f = () => setEnded(true) // the session ended while the panel was open
    addEventListener('hashtarg:signout', f); return () => removeEventListener('hashtarg:signout', f)
  }, [])
  useEffect(() => { document.title = `${ok ? ALL.find(t => t[0] === tab)?.[1] || 'Admin' : 'Sign in'} | Hashtarg admin`; window.scrollTo(0, 0) }, [tab, ok])
  const [dark, setDark] = useState(() => keep('hashtarg.theme') === 'dark')
  useEffect(() => { document.documentElement.classList.toggle('adark', dark); localStorage.setItem('hashtarg.theme', dark ? 'dark' : 'light'); return () => document.documentElement.classList.remove('adark') }, [dark])
  if (user === undefined) return <div className="login boot" role="status" aria-label="Loading"><span className="spin" /></div>
  if (!ok) return <Login dark={dark} done={u => { setUser(u); nav('/admin/dashboard', { replace: true }) }} />
  if (!ALL.some(t => t[0] === tab)) return <Navigate to="/admin/dashboard" replace />
  const out = async () => {
    if (!await guard()) return
    try { await api('admin/logout', { method: 'POST', quiet: true }) } catch (e) { if (e.status !== 401) return ask({ icon: 'out', title: 'You are still signed in', text: e.message, yes: 'Close', only: true, safe: true }) }
    setUser(null)
  }
  // When the session ends, the sign-in form is placed on top, so unsaved changes underneath are kept.
  return <>{ended && <div className="relog"><Login dark={dark} note="Your session has ended. Sign in again to continue. Your unsaved changes are kept." done={u => { setUser(u); setEnded(false); refresh() }} /></div>}
    <Shell ended={ended} tab={tab} dark={dark} setDark={setDark} go={async t => await guard() && nav('/admin/' + t)} out={out} /></>
}

function Login({ done, dark, note }) {
  const [f, setF] = useState({ e: '', p: '', keep: false }), [err, setErr] = useState(''), [show, setShow] = useState(false), [busy, setBusy] = useState(false)
  const submit = async e => {
    e.preventDefault(); setErr('')
    setBusy(true)
    try { done(await api('admin/login', { method: 'POST', body: { email: f.e.trim(), password: f.p, keep: f.keep }, quiet: true })) } catch (x) { setErr(x.message); setBusy(false) }
  }
  return (
    <div className="login"><Ribbons />
      <motion.div className="lbox" initial={{ opacity: 0, y: 22 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: .6, ease: [.16, 1, .3, 1] }}>
      <aside aria-hidden="true"><img src="/mark.png" width="512" height="512" alt="" className="lmark" /><div><small>Hashtarg administration</small><h2>Everything on your website, managed in one place.</h2></div>
        <ul>{[['brief', 'Quotation requests and enquiries'], ['call', 'Consultation bookings and availability'], ['build', 'Services, projects, articles and reviews']].map(([i, t]) => <li key={i}><span className="tile"><Icon n={i} s={20} /></span>{t}</li>)}</ul></aside>
      <form onSubmit={submit}>
        <Logo dark={dark} />
        <div><h1>Sign in</h1><p>{note || 'Manage bookings and website content.'}</p></div>
        {err && <p className="err" role="alert">{err}</p>}
        <label>Email<input type="email" required autoComplete="username" value={f.e} onChange={e => setF({ ...f, e: e.target.value })} /></label>
        <label>Password<span className="pw"><input type={show ? 'text' : 'password'} required autoComplete="current-password" value={f.p} onChange={e => setF({ ...f, p: e.target.value })} /><button type="button" onClick={() => setShow(!show)}>{show ? 'Hide' : 'Show'}</button></span></label>
        <label className="keep"><input type="checkbox" checked={f.keep} onChange={e => setF({ ...f, keep: e.target.checked })} />Keep me signed in on this device</label>
        <button className="btn amber" disabled={busy}>{busy ? 'Signing in' : 'Sign in'} <Icon n="arrow" s={18} /></button>
        <a href="/">Return to website</a>
      </form></motion.div></div>
  )
}

function Shell({ tab, go, out, dark, setDark, ended }) {
  const [id, setId] = useState(null), [list, err] = useLoad(db.listBookings, []), [quotes] = useLoad(db.listQuotes, []), pend = list.filter(b => b.status === 'pending').length, sel = list.find(b => b.id === id)
  const [slim, setSlim] = useState(() => keep('hashtarg.sidebar') === 'slim'), [tip, setTip] = useState(null), t = useRef(0), [menu, setMenu] = useState(false)
  const nq = quotes.filter(x => x.status === 'new').length, info = INFO[tab], grp = NAV.find(g => g[1].some(i => i[0] === tab))[0], page = ALL.find(t => t[0] === tab)
  useEffect(() => { if (!menu) return; const f = e => e.key === 'Escape' && setMenu(false); addEventListener('keydown', f); return () => removeEventListener('keydown', f) }, [menu])
  // New requests appear without reloading the page.
  useEffect(() => {
    const f = () => !document.hidden && !ended && refresh(), n = setInterval(f, 60000)
    document.addEventListener('visibilitychange', f); return () => { clearInterval(n); document.removeEventListener('visibilitychange', f) }
  }, [ended])
  const flip = () => { if (matchMedia('(max-width: 860px)').matches) return setMenu(!menu); const n = !slim; setSlim(n); setTip(null); localStorage.setItem('hashtarg.sidebar', n ? 'slim' : 'full') }
  // While collapsed, each icon shows a label beside it. The label can be clicked as well, so it stays open while the pointer moves across.
  const hide = () => { clearTimeout(t.current); t.current = setTimeout(() => setTip(null), 140) }
  const label = (l, act) => slim ? { onPointerEnter: e => { clearTimeout(t.current); setTip({ l, act, y: e.currentTarget.getBoundingClientRect().top }) }, onPointerLeave: hide, 'aria-label': l } : {}
  const pick = act => () => { setTip(null); setMenu(false); act() }
  const count = k => k === 'bookings' ? pend : k === 'quotes' ? nq : 0
  return (
    <div className={`adm ${slim ? 'slim' : ''} ${menu ? 'navopen' : ''}`}><Confirm />
      {menu && <div className="scrim" onClick={() => setMenu(false)} />}
      <nav aria-label="Admin" id="admin-menu"><Logo dark={dark} /><img src="/mark.png" width="512" height="512" alt="Hashtarg" className="mk" />
        <div className="scroll" data-lenis-prevent onScroll={() => setTip(null)}>{NAV.map(([g, items]) => <div key={g}>{g && <small>{g}</small>}{items.map(([k, l, i]) => <button key={k} aria-current={tab === k ? 'page' : undefined} onClick={pick(() => go(k))} {...label(l, () => go(k))}><Icon n={i} s={22} /><span>{l}</span>{(x => x > 0 && <em aria-label={`${x} new`}>{x}</em>)(count(k))}</button>)}</div>)}</div>
        <a className="nsite" href="/" target="_blank" rel="noreferrer" {...label('View website', () => window.open('/', '_blank'))}><Icon n="globe" s={22} /><span>View website</span></a></nav>
      {tip && <button key={tip.l} type="button" tabIndex={-1} className="menutip" style={{ top: tip.y }} onPointerEnter={() => clearTimeout(t.current)} onPointerLeave={hide} onClick={pick(tip.act)}>{tip.l}</button>}
      <div className="col"><TopBar pages={ALL} list={list} quotes={quotes} go={go} open={setId} dark={dark} setDark={setDark} slim={slim} menu={menu} flip={flip} out={out} logo={<Logo dark={dark} />} />
      <main><motion.div key={tab} initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: .5, ease: [.16, 1, .3, 1] }}>
        {err && !ended && REQ.includes(tab) && <p className="err" role="alert">Requests could not be loaded, so this page may be incomplete. {err.message} <button onClick={refresh}>Try again</button></p>}
        <header className="ahead"><span className="tile"><Icon n={page[2]} s={24} /></span><div>{grp && <small>{grp}</small>}<h1>{page[1]}</h1><p>{info[0]}</p></div>
          {info[1] && <a className="btn line" href={info[1]} target="_blank" rel="noreferrer"><Icon n="globe" s={18} />View on website</a>}</header>
        {tab === 'dashboard' ? <Dashboard list={list} quotes={quotes} open={setId} go={go} /> : tab === 'visitors' ? <Visitors go={go} /> : tab === 'visit-log' ? <VisitLog /> : <>
          {tab === 'quotes' ? <Quotes list={quotes} /> : tab === 'bookings' ? <Bookings list={list} open={setId} /> : tab === 'calendar' ? <Cal list={list} open={setId} /> : tab === 'availability' ? <Hours /> : <Content tab={tab} />}</>}
      </motion.div></main></div>
      <div className="bbar" role="navigation" aria-label="Quick links">{[['dashboard', 'Overview', 'dash'], ['quotes', 'Requests', 'brief'], ['bookings', 'Bookings', 'call'], ['home', 'Content', 'build']].map(([k, l, i]) => <button key={k} type="button" aria-current={tab === k || (k === 'home' && grp === 'Website content') ? 'page' : undefined} onClick={pick(() => go(k))}><span><Icon n={i} s={22} />{count(k) > 0 && <em>{count(k)}</em>}</span>{l}</button>)}
        <button type="button" aria-expanded={menu} aria-controls="admin-menu" onClick={() => setMenu(!menu)}><span><Icon n="menu" s={22} /></span>Menu</button></div>
      {sel && !ended && <Detail key={sel.id} b={sel} close={() => setId(null)} />}
    </div>
  )
}
