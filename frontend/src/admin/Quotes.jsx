import { useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import Icon from '../components/Icon'
import { db } from '../booking/store'
import { ask, run, toast } from './Confirm'

const ST = { new: 'New', replied: 'Replied', closed: 'Closed' }
const day = d => new Date(d).toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric' })
export default function Quotes({ list }) {
  const [open, setOpen] = useState(null), [f, setF] = useState('all'), [q, setQ] = useState('')
  if (!list.length) return <div className="panel"><div className="none"><Icon n="doc" s={40} /><p>No quotation requests yet. New requests from the quotation page will appear here.</p><a className="btn amber" href="/get-a-quote">Open the quotation page</a></div></div>
  const find = q.trim().toLowerCase(), rows = [...list].reverse().filter(x => (f === 'all' || x.status === f) && (!find || `${x.name} ${x.email} ${x.company || ''} ${x.id} ${x.services.join(' ')}`.toLowerCase().includes(find)))
  return <section className="panel sect quotes">
    <div className="tools"><div className="seg" role="group" aria-label="Filter by status">{['all', ...Object.keys(ST)].map(s => <button key={s} type="button" aria-pressed={f === s} onClick={() => setF(s)}>{s === 'all' ? 'All' : ST[s]} <small>{s === 'all' ? list.length : list.filter(x => x.status === s).length}</small></button>)}</div>
      <div className="srch"><Icon n="search" s={18} /><input type="search" aria-label="Search requests" placeholder="Search name, email or reference" value={q} onChange={e => setQ(e.target.value)} /></div></div>
    {rows.length ? <div className="items">{rows.map(q => <div key={q.id} className={`item ${open === q.id ? 'open' : ''}`}>
      <div className="bar"><button className="ttl" aria-expanded={open === q.id} onClick={() => setOpen(open === q.id ? null : q.id)}><span className="ini">{q.name[0]}</span><span><b>{q.name}<i className={`kind ${q.kind === 'enquiry' ? 'enq' : ''}`}>{q.kind === 'enquiry' ? 'Enquiry' : 'Quotation'}</i></b><small>{q.services.join(', ')}, {day(q.created)}</small></span><Icon n="down" s={18} /></button>
        <select aria-label={`Status of the request from ${q.name}`} className={`qst ${q.status}`} value={q.status} onChange={e => { const v = e.target.value; run(db.updateQuote(q.id, { status: v }).then(() => toast(`The request from ${q.name} is marked as ${ST[v].toLowerCase()}.`))) }}>{Object.entries(ST).map(([k, l]) => <option key={k} value={k}>{l}</option>)}</select>
        <button className="sq" aria-label={`Delete the request from ${q.name}`} onClick={async () => await ask({ title: 'Delete this request?', text: `The request from ${q.name} (${q.id}) will be deleted permanently. This cannot be undone.` }) && run(db.deleteQuote(q.id))}><Icon n="trash" s={18} /></button></div>
      <AnimatePresence initial={false}>{open === q.id && <motion.div initial={{ height: 0, opacity: 0 }} animate={{ height: 'auto', opacity: 1 }} exit={{ height: 0, opacity: 0 }} transition={{ duration: .3 }} style={{ overflow: 'hidden' }}>
        <dl className="qinfo">{[['Reference', q.id], ['Email', q.email], ['Company', q.company], ['Phone', q.phone], ['Size', q.size], ['Content', q.ready], ['Deadline', q.when], ['Budget', q.budget], ['Purpose', q.use], ['Project details', q.details], ['Came from', q.from], ['First page', q.first], ['Sent from', q.page]].filter(x => x[1]).map(([l, v]) => <div key={l}><dt>{l}</dt><dd>{v}</dd></div>)}</dl>
        <a className="btn amber qreply" href={`mailto:${q.email}?subject=${encodeURIComponent(`Your quotation request (${q.id})`)}&body=${encodeURIComponent(`Dear ${q.name},\n\nThank you for your request.\n\n`)}`}><Icon n="mail" s={18} />Reply by email</a></motion.div>}</AnimatePresence>
    </div>)}</div> : <div className="none"><Icon n="search" s={36} /><p>No requests match this filter.</p><button className="btn line" onClick={() => { setF('all'); setQ('') }}>Show all requests</button></div>}</section>
}
