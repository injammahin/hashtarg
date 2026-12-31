import { useEffect, useMemo, useState } from 'react'
import { motion, useReducedMotion } from 'framer-motion'
import { Area, AreaChart, CartesianGrid, ResponsiveContainer, Tooltip, XAxis, YAxis } from 'recharts'
import Icon from '../components/Icon'
import { api } from '../api'
import { useContent } from '../content/content'
import { subsOf } from '../content/seo'
import { AMB, C4, Card, Donut, tick } from './Dashboard'
import { ask } from './Confirm'

// Admin > Visitors. The website's own cookieless log: live visitors, traffic, pages, sources and every visit step by step.
const tz = Intl.DateTimeFormat().resolvedOptions().timeZone
const region = (() => { try { return new Intl.DisplayNames(['en'], { type: 'region' }) } catch { return null } })()
export const flag = c => c && /^[A-Z]{2}$/.test(c) ? c : '?'
export const land = c => c && /^[A-Z]{2}$/.test(c) ? region?.of(c) || c : 'Unknown'
export const dur = s => s < 60 ? `${s}s` : s < 3600 ? `${Math.floor(s / 60)}m ${String(s % 60).padStart(2, '0')}s` : `${Math.floor(s / 3600)}h ${Math.floor(s % 3600 / 60)}m`
const SITES = [[/google\./, 'Google'], [/bing\./, 'Bing'], [/duckduckgo/, 'DuckDuckGo'], [/yahoo\./, 'Yahoo'], [/chatgpt|openai/, 'ChatGPT'], [/perplexity/, 'Perplexity'], [/linkedin|lnkd/, 'LinkedIn'], [/facebook|fb\./, 'Facebook'], [/instagram/, 'Instagram'], [/^t\.co$|twitter|x\.com/, 'X (Twitter)'], [/reddit/, 'Reddit'], [/pinterest/, 'Pinterest'], [/youtube/, 'YouTube'], [/whatsapp/, 'WhatsApp']]
const src = s => SITES.find(([r]) => r.test(s || ''))?.[1] || (s || 'Direct').replace(/^www\./, '')
const ACTS = { generate_lead: ['Requests sent', 'check'], quote_click: ['Quote clicks', 'brief'], booking_click: ['Booking clicks', 'call'], whatsapp: ['WhatsApp', 'mail'], email: ['Email', 'mail'], phone: ['Phone', 'call'], social: ['Social links', 'globe'], outbound: ['Other websites', 'arrow'] }
const PERIODS = [[1, 'Today'], [7, '7 days'], [30, '30 days'], [90, '90 days']]
const ago = t => { const m = Math.round((Date.now() - +new Date(t)) / 60000); return m < 1 ? 'Just now' : m < 60 ? `${m} min` : `${Math.floor(m / 60)} h ${m % 60} min` }
const when = t => new Date(t).toLocaleString('en-US', { month: 'short', day: 'numeric', hour: 'numeric', minute: '2-digit' })

function Rank({ rows, name = r => r.n, side, empty = 'No visits in this period yet.', k = 0 }) {
  const max = Math.max(1, ...rows.map(r => r.v))
  return rows.length ? <ol className="rank">{rows.map((r, i) => <li key={r.n + i}><i style={{ '--w': r.v / max, animationDelay: `${.25 + k * .05 + i * .04}s` }} /><span>{name(r)}</span><b>{r.v}</b>{side && <small>{side(r)}</small>}</li>)}</ol> : <p className="empty">{empty}</p>
}

const Tip2 = ({ active, payload, label }) => active && payload?.length ? <div className="tip"><small>{label}</small>{payload.map(p => <b key={p.dataKey} style={{ display: 'block' }}>{p.value} {p.dataKey === 'v' ? 'visits' : 'page views'}</b>)}</div> : null

export default function Visitors() {
  const c = useContent(), [days, setDays] = useState(7), [d, setD] = useState(null), [err, setErr] = useState(''), [open, setOpen] = useState(null), [more, setMore] = useState(25), [again, setAgain] = useState(0), anim = !useReducedMotion()
  // Page titles instead of addresses, where the page is known.
  const names = useMemo(() => Object.fromEntries([['/', 'Home'], ...[...c.services, ...subsOf(c)].map(s => [s.path, s.title]), ...(c.posts || []).map(p => ['/blog/' + p.slug, p.t]),
    ['/services', 'Services'], ['/portfolio', 'Portfolio'], ['/about', 'About'], ['/contact', 'Contact'], ['/get-a-quote', 'Get a quote'], ['/book', 'Book a consultation'], ['/blog', 'Blog'], ['/privacy-policy', 'Privacy policy'], ['/terms-and-conditions', 'Terms and conditions']]), [c])
  const page = p => { const q = p.replace(/\/+$/, '') || '/'; return <span className="pg"><b>{names[q] || q}</b>{names[q] && q !== '/' && <small>{q}</small>}</span> }
  useEffect(() => {
    let stop = false
    const load = () => !document.hidden && api(`admin/visitors?days=${days}&tz=${encodeURIComponent(tz)}`, { quiet: true }).then(x => { if (!stop) { setD(x); setErr('') } }, e => !stop && setErr(e.message))
    load(); const n = setInterval(load, 30000); document.addEventListener('visibilitychange', load)
    return () => { stop = true; clearInterval(n); document.removeEventListener('visibilitychange', load) }
  }, [days, again])
  const top = <div className="top"><div><h2>Visitor activity</h2><p className="livep"><span className={d?.live.length ? 'dot on' : 'dot'} />{d ? d.live.length ? <><b>{d.live.length}</b> {d.live.length === 1 ? 'person is' : 'people are'} on the website now</> : 'Nobody is on the website right now' : 'Loading'}<small>Updates every 30 seconds</small></p></div>
    <div className="seg" role="group" aria-label="Period">{PERIODS.map(([n, l]) => <button key={n} aria-pressed={days === n} onClick={() => { setDays(n); setMore(25) }}>{l}</button>)}</div></div>
  if (!d) return <div className="dash vis">{top}{err ? <p className="err" role="alert">The visitor data could not be loaded. {err}</p> : <div className="vload"><span className="spin" /></div>}</div>

  const ch = (a, b, s = '', bad) => { const x = a - b; return <span className={x === 0 ? '' : (x > 0) !== !!bad ? 'up' : 'down'}>{x === 0 ? 'No change' : `${x > 0 ? '+' : ''}${x}${s}`}<em> from the previous period</em></span> }
  const { now: n, before: b } = d, per = days === 1 ? 'yesterday' : 'previous period'
  const kpis = [['Visits', n.visits, ch(n.visits, b.visits), 'v'], ['Page views', n.views, ch(n.views, b.views), 'p'], ['Average visit', dur(n.secs), ch(n.secs, b.secs, 's'), 'v'], ['Bounce rate', n.bounce + '%', ch(n.bounce, b.bounce, ' points', true), 'p']]
  // For example your own visit from a phone that has not signed in to the admin panel.
  const drop = async v => {
    if (!await ask({ icon: 'trash', title: 'Remove this visit?', text: `The visit from ${land(v.country)} on ${when(v.at)} and its ${v.pages.length} page ${v.pages.length === 1 ? 'view' : 'views'} will be deleted from the visitor log.`, yes: 'Remove' })) return
    try { await api('admin/visitors/' + v.id, { method: 'DELETE' }); setOpen(null); setAgain(x => x + 1) } catch (e) { ask({ icon: 'trash', title: 'The visit was not removed', text: e.message, yes: 'Close', only: true, safe: true }) }
  }
  const acts = d.actions.reduce((o, a) => ({ ...o, [a.n]: a.v }), {})
  return <div className="dash vis">{top}
    {!n.visits && <p className="note">No visits have been recorded in this period yet. Visits appear here a few seconds after someone opens the website. Your own visits to the admin panel are not counted.</p>}
    <div className="kpis">{kpis.map(([l, v, s, key], k) => <Card key={l} t={l} k={k}><div className="kv"><b>{v}</b><div className="spark" aria-hidden="true"><ResponsiveContainer width="100%" height={46}><AreaChart data={d.series} margin={{ top: 3, bottom: 1, left: 0, right: 0 }}><Area type="monotone" dataKey={key} stroke={AMB} strokeWidth={2} fill={AMB} fillOpacity={.12} dot={false} isAnimationActive={anim} animationDuration={1400} /></AreaChart></ResponsiveContainer></div></div><small className="chg" title={`Compared with the ${per}`}>{s}</small></Card>)}</div>

    <div className="g21">
      <Card k={4} t="Visits over time" sub={days === 1 ? 'Visits and page views by hour today' : 'Visits and page views by day'}>
        <ul className="lgd"><li><i style={{ background: AMB }} />Visits</li><li><i style={{ background: C4[1] }} />Page views</li></ul>
        <ResponsiveContainer width="100%" height={270}><AreaChart key={days} data={d.series} margin={{ top: 10, right: 8, left: -22, bottom: 0 }}>
          <defs><linearGradient id="vg" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor={AMB} stopOpacity=".34" /><stop offset="1" stopColor={AMB} stopOpacity=".02" /></linearGradient></defs>
          <CartesianGrid vertical={false} stroke="var(--grid)" /><XAxis dataKey="l" tick={tick} tickLine={false} axisLine={{ stroke: 'var(--fld)' }} minTickGap={36} /><YAxis allowDecimals={false} tick={tick} tickLine={false} axisLine={false} />
          <Tooltip content={<Tip2 />} cursor={{ stroke: 'var(--mut)', strokeWidth: 1 }} />
          <Area type="monotone" dataKey="p" stroke={C4[1]} strokeWidth={2} fill="none" dot={false} activeDot={{ r: 4 }} isAnimationActive={anim} animationDuration={1500} />
          <Area type="monotone" dataKey="v" stroke={AMB} strokeWidth={2} fill="url(#vg)" activeDot={{ r: 5, stroke: 'var(--sf)', strokeWidth: 2 }} isAnimationActive={anim} animationDuration={1700} /></AreaChart></ResponsiveContainer></Card>
      <Card k={5} t="On the website now" sub={`Active in the last 5 minutes`} className="live">{d.live.length ? <ul>{d.live.map((v, i) => <motion.li key={i} initial={{ opacity: 0, x: -8 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: .05 * i }}>
        <span className="fl" title={land(v.country)}>{flag(v.country)}</span><div>{page(v.path)}<small>{land(v.country)} · {v.device} · {src(v.source)}</small></div><em>{ago(v.since)}<small>{v.pages} {v.pages === 1 ? 'page' : 'pages'}</small></em></motion.li>)}</ul>
        : <div className="calm"><span className="dot" /><p>Nobody is on the website right now.</p><small>New visitors appear here within 30 seconds.</small></div>}</Card>
    </div>

    <Card k={6} t="What visitors did" sub="Clicks and requests that show interest" className="acts"><div>{Object.entries(ACTS).map(([k, [l, i]]) => <div key={k} className={acts[k] ? 'on' : ''}><span className="tile"><Icon n={i} s={18} /></span><b>{acts[k] || 0}</b><small>{l}</small></div>)}</div></Card>

    <div className="trio">
      <Card k={7} t="Most viewed pages" sub="Views, with the average time on the page"><Rank k={7} rows={d.pages} name={r => page(r.n)} side={r => dur(r.s)} /></Card>
      <Card k={8} t="Where visitors land" sub="The first page of each visit"><Rank k={8} rows={d.landing} name={r => page(r.n)} /></Card>
      <Card k={9} t="Where visitors leave" sub="The last page of each visit, with the exit rate"><Rank k={9} rows={d.exits} name={r => page(r.n)} side={r => r.r + '%'} /></Card>
    </div>
    <div className="trio">
      <Card k={10} t="Traffic sources" sub="Where each visit came from"><Rank k={10} rows={d.sources} name={r => <span className="pg"><b>{src(r.n)}</b>{src(r.n) !== r.n && r.n !== 'Direct' && <small>{r.n}</small>}</span>} side={r => Math.round(r.v / n.visits * 100) + '%'} /></Card>
      <Card k={11} t="Countries" sub="Estimated from the visitor's time zone"><Rank k={11} rows={d.countries} name={r => <span className="pg"><b><span className="fl">{flag(r.n)}</span>{land(r.n)}</b></span>} side={r => Math.round(r.v / n.visits * 100) + '%'} /></Card>
      <Card k={12} t="Devices" sub={d.browsers.length ? `Most used browser: ${d.browsers[0].n}` : 'Phone, tablet or computer'}><Donut key={days} anim={anim} unit="visits" center="visits" data={['Desktop', 'Mobile', 'Tablet'].map((x, i) => ({ n: x, v: d.devices.find(r => r.n === x)?.v || 0, c: C4[i] }))} /></Card>
    </div>

    <Card k={13} t="Visit log" sub="Every visit in this period, newest first. Open a visit to see each page in order." className="vlog">{d.log.length ? <>
      <div className="vrow vh" aria-hidden="true"><span>Started</span><span>Visitor</span><span>Came from</span><span>Pages</span><span>Time</span><span /></div>
      {d.log.slice(0, more).map((v, i) => { const o = open === v.id + v.at; return <div key={v.id + v.at} className={o ? 'vitem open' : 'vitem'}>
        <button className="vrow" aria-expanded={o} onClick={() => setOpen(o ? null : v.id + v.at)}><span>{when(v.at)}</span><span><span className="fl">{flag(v.country)}</span>{land(v.country)}<small>{v.device} · {v.browser} · {v.os}</small></span><span>{src(v.source)}</span><span>{v.pages.length}{v.actions.length > 0 && <em className="hot">{v.actions.length} {v.actions.length === 1 ? 'action' : 'actions'}</em>}</span><span>{dur(v.secs)}</span><Icon n="down" s={16} /></button>
        {o && <motion.ol className="trail" initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: 'auto' }}>{v.pages.map((p, j) => <li key={j}><i>{j + 1}</i>{page(p.p)}<small>{dur(p.s)} · read {p.sc}%</small>{v.actions.filter(a => a.p === p.p).map((a, z) => <em key={z} className="hot">{ACTS[a.n]?.[0] || a.n}{a.x ? `: ${a.x}` : ''}</em>)}</li>)}{<li className="end"><i><Icon n="out" s={14} /></i><span className="pg"><b>Left the website</b></span><button type="button" className="btn line vdel" onClick={() => drop(v)}><Icon n="trash" s={16} />Remove this visit</button></li>}</motion.ol>}
      </div> })}
      {d.log.length > more && <button className="btn line more" onClick={() => setMore(more + 25)}>Show more visits</button>}</> : <p className="empty">No visits in this period yet.</p>}</Card>
    <p className="fine2">Counted without cookies or personal data. A visit lasts while the browser tab stays open. Search engine robots, the admin panel and any browser where you have signed in to the admin panel are not counted, and neither are visits from Bangladesh. Countries are estimated from the visitor's time zone.</p>
  </div>
}
