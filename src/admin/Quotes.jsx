import { useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import Icon from '../components/Icon'
import { db, useData } from '../booking/store'
import { ask } from './Confirm'

const ST = { new: 'New', replied: 'Replied', closed: 'Closed' }
export default function Quotes() {
  const list = useData(db.listQuotes, []), [open, setOpen] = useState(null)
  if (!list.length) return <div className="panel"><div className="none"><Icon n="doc" s={40} /><p>No quotation requests yet. New requests from the quotation page will appear here.</p><a className="btn amber" href="/get-a-quote">Open the quotation page</a></div></div>
  return <section className="panel sect"><div className="items">{[...list].reverse().map(q => <div key={q.id} className={`item ${open === q.id ? 'open' : ''}`}>
    <div className="bar"><button className="ttl" aria-expanded={open === q.id} onClick={() => setOpen(open === q.id ? null : q.id)}><span><b>{q.name}</b><small>{q.kind === 'enquiry' ? 'Enquiry: ' : ''}{q.services.join(', ')}, {new Date(q.created).toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric' })}</small></span><Icon n="down" s={18} /></button>
      <select aria-label={`Status of the request from ${q.name}`} className="qst" value={q.status} onChange={e => db.updateQuote(q.id, { status: e.target.value })}>{Object.entries(ST).map(([k, l]) => <option key={k} value={k}>{l}</option>)}</select>
      <button className="sq" aria-label={`Delete the request from ${q.name}`} onClick={async () => await ask({ title: 'Delete this request?', text: `The request from ${q.name} (${q.id}) will be deleted permanently. This cannot be undone.` }) && db.deleteQuote(q.id)}><Icon n="trash" s={18} /></button></div>
    <AnimatePresence initial={false}>{open === q.id && <motion.div initial={{ height: 0, opacity: 0 }} animate={{ height: 'auto', opacity: 1 }} exit={{ height: 0, opacity: 0 }} transition={{ duration: .3 }} style={{ overflow: 'hidden' }}>
      <dl className="qinfo">{[['Reference', q.id], ['Email', q.email], ['Company', q.company], ['Phone', q.phone], ['Size', q.size], ['Content', q.ready], ['Deadline', q.when], ['Budget', q.budget], ['Purpose', q.use], ['Project details', q.details], ['Came from', q.from], ['First page', q.first], ['Sent from', q.page]].filter(x => x[1]).map(([l, v]) => <div key={l}><dt>{l}</dt><dd>{v}</dd></div>)}</dl>
      <a className="btn amber qreply" href={`mailto:${q.email}?subject=${encodeURIComponent(`Your quotation request (${q.id})`)}&body=${encodeURIComponent(`Dear ${q.name},\n\nThank you for your request.\n\n`)}`}>Reply by email</a></motion.div>}</AnimatePresence>
  </div>)}</div></section>
}
