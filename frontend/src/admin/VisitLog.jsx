import { useEffect, useMemo, useState } from 'react'
import { motion } from 'framer-motion'
import Icon from '../components/Icon'
import { api } from '../api'
import { useContent } from '../content/content'
import { subsOf } from '../content/seo'
import { Card } from './Dashboard'
import { ask } from './Confirm'
import { ACTS, PERIODS, dur, flag, land, src, when } from './Visitors'

// Admin > Visit log. Every visit in the period, newest first, 25 to a page.
const tz = Intl.DateTimeFormat().resolvedOptions().timeZone

// Page numbers with gaps: 1 … 4 5 6 … 20
const nums = (p, n) => {
  const s = [...new Set([1, p - 1, p, p + 1, n])].filter(x => x >= 1 && x <= n).sort((a, b) => a - b)
  return s.flatMap((x, i) => i && x - s[i - 1] > 1 ? ['…' + x, x] : [x])
}

export default function VisitLog() {
  const c = useContent(), [days, setDays] = useState(7), [page, setPage] = useState(1), [d, setD] = useState(null), [err, setErr] = useState(''), [open, setOpen] = useState(null), [again, setAgain] = useState(0)
  const names = useMemo(() => Object.fromEntries([['/', 'Home'], ...[...c.services, ...subsOf(c)].map(s => [s.path, s.title]), ...(c.posts || []).map(p => ['/blog/' + p.slug, p.t]),
    ['/services', 'Services'], ['/portfolio', 'Portfolio'], ['/about', 'About'], ['/contact', 'Contact'], ['/get-a-quote', 'Get a quote'], ['/book', 'Book a consultation'], ['/blog', 'Blog'], ['/privacy-policy', 'Privacy policy'], ['/terms-and-conditions', 'Terms and conditions']]), [c])
  const pg = p => { const q = p.replace(/\/+$/, '') || '/'; return <span className="pg"><b>{names[q] || q}</b>{names[q] && q !== '/' && <small>{q}</small>}</span> }

  useEffect(() => {
    let stop = false
    const load = () => !document.hidden && api(`admin/visitors/log?days=${days}&page=${page}&tz=${encodeURIComponent(tz)}`, { quiet: true }).then(x => { if (!stop) { setD(x); setErr('') } }, e => !stop && setErr(e.message))
    load(); const n = setInterval(load, 30000); document.addEventListener('visibilitychange', load)
    return () => { stop = true; clearInterval(n); document.removeEventListener('visibilitychange', load) }
  }, [days, page, again])

  const to = p => { setPage(p); setOpen(null); document.querySelector('.vlog')?.scrollIntoView({ behavior: 'smooth', block: 'start' }) }
  const drop = async v => {
    if (!await ask({ icon: 'trash', title: 'Remove this visit?', text: `The visit from ${land(v.country)} on ${when(v.at)} and its ${v.pages.length} page ${v.pages.length === 1 ? 'view' : 'views'} will be deleted from the visitor log.`, yes: 'Remove' })) return
    try { await api('admin/visitors/' + v.id, { method: 'DELETE' }); setOpen(null); setAgain(x => x + 1) } catch (e) { ask({ icon: 'trash', title: 'The visit was not removed', text: e.message, yes: 'Close', only: true, safe: true }) }
  }

  const top = <div className="top"><div><h2>Visit history</h2><p className="livep">{d ? <><b>{d.total}</b> {d.total === 1 ? 'visit' : 'visits'} in this period</> : 'Loading'}<small>Updates every 30 seconds</small></p></div>
    <div className="seg" role="group" aria-label="Period">{PERIODS.map(([n, l]) => <button key={n} aria-pressed={days === n} onClick={() => { setDays(n); setPage(1); setOpen(null) }}>{l}</button>)}</div></div>
  if (!d) return <div className="dash vis">{top}{err ? <p className="err" role="alert">The visit log could not be loaded. {err}</p> : <div className="vload"><span className="spin" /></div>}</div>

  const a = (d.page - 1) * d.per + 1, b = a + d.log.length - 1
  return <div className="dash vis">{top}
    <Card t="Every visit" sub="Newest first. Open a visit to see each page in order." className="vlog">{d.log.length ? <>
      <div className="vrow vh" aria-hidden="true"><span>Started</span><span>Visitor</span><span>Came from</span><span>Pages</span><span>Time</span><span /></div>
      {d.log.map(v => { const o = open === v.id + v.at; return <div key={v.id + v.at} className={o ? 'vitem open' : 'vitem'}>
        <button className="vrow" aria-expanded={o} onClick={() => setOpen(o ? null : v.id + v.at)}><span>{when(v.at)}</span><span><span className="fl">{flag(v.country)}</span>{land(v.country)}<small>{v.device} · {v.browser} · {v.os}</small></span><span>{src(v.source)}</span><span>{v.pages.length}{v.actions.length > 0 && <em className="hot">{v.actions.length} {v.actions.length === 1 ? 'action' : 'actions'}</em>}</span><span>{dur(v.secs)}</span><Icon n="down" s={16} /></button>
        {o && <motion.ol className="trail" initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: 'auto' }}>{v.pages.map((p, j) => <li key={j}><i>{j + 1}</i>{pg(p.p)}<small>{dur(p.s)} · read {p.sc}%</small>{v.actions.filter(x => x.p === p.p).map((x, z) => <em key={z} className="hot">{ACTS[x.n]?.[0] || x.n}{x.x ? `: ${x.x}` : ''}</em>)}</li>)}<li className="end"><i><Icon n="out" s={14} /></i><span className="pg"><b>Left the website</b></span><button type="button" className="btn line vdel" onClick={() => drop(v)}><Icon n="trash" s={16} />Remove this visit</button></li></motion.ol>}
      </div> })}
      {d.pages > 1 && <nav className="pager" aria-label="Visit log pages">
        <small>Showing {a}–{b} of {d.total}</small>
        <div><button type="button" disabled={d.page === 1} onClick={() => to(d.page - 1)} aria-label="Previous page"><Icon n="down" s={16} /></button>
          {nums(d.page, d.pages).map(x => typeof x === 'string' ? <span key={x}>…</span> : <button type="button" key={x} aria-current={x === d.page ? 'page' : undefined} onClick={() => to(x)}>{x}</button>)}
          <button type="button" disabled={d.page === d.pages} onClick={() => to(d.page + 1)} aria-label="Next page"><Icon n="down" s={16} /></button></div>
      </nav>}</> : <p className="empty">No visits in this period yet.</p>}</Card>
    <p className="fine2">Counted without cookies or personal data. Search engine robots, the admin panel and any browser where you have signed in to the admin panel are not counted, and neither are visits from Bangladesh.</p>
  </div>
}
