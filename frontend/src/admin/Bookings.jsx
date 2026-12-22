import { useEffect, useRef, useState } from 'react'
import Icon from '../components/Icon'
import MeetIcon from '../components/MeetIcon'
import Month from '../booking/Month'
import { ask, run } from './Confirm'
import { db, useLoad, refresh, DEFAULTS, key, fromKey, fmtDate, fmtTime, tzName, localTz } from '../booking/store'

export const ST = { pending: 'Pending', confirmed: 'Confirmed', completed: 'Completed', cancelled: 'Cancelled' }
export const Badge = ({ s }) => <span className={`badge ${s}`}>{ST[s]}</span>
export const short = iso => new Date(iso).toLocaleDateString('en-GB', { weekday: 'short', day: 'numeric', month: 'short' })

export function Bookings({ list, open }) {
  const now = Date.now(), up = list.filter(b => +new Date(b.start) > now && b.status !== 'cancelled')
  return <><dl className="nums">{[['Pending requests', list.filter(b => b.status === 'pending').length], ['Upcoming', up.length], ['Next 7 days', up.filter(b => +new Date(b.start) < now + 7 * 864e5).length], ['Completed', list.filter(b => b.status === 'completed').length]].map(([l, n], i) => <div key={l}><dt><Icon n={['clock', 'call', 'list', 'check'][i]} s={18} />{l}</dt><dd>{n}</dd></div>)}</dl><List list={list} open={open} /></>
}

function List({ list, open }) {
  const [f, setF] = useState('all'), [q, setQ] = useState('')
  const rows = list.filter(b => (f === 'all' || b.status === f) && [b.name, b.email, b.company, b.id].join(' ').toLowerCase().includes(q.trim().toLowerCase())).sort((a, b) => a.start < b.start ? 1 : -1)
  return (
    <div className="panel">
      <div className="tools"><div className="seg" role="group" aria-label="Filter by status">{['all', ...Object.keys(ST)].map(s => <button key={s} aria-pressed={f === s} onClick={() => setF(s)}>{s === 'all' ? 'All' : ST[s]} <small>{s === 'all' ? list.length : list.filter(b => b.status === s).length}</small></button>)}</div>
        <div className="srch"><Icon n="search" s={18} /><input type="search" aria-label="Search bookings" placeholder="Search name, email or reference" value={q} onChange={e => setQ(e.target.value)} /></div></div>
      {rows.length ? <div className="tbl"><table><thead><tr><th>Client</th><th>Services</th><th>Date and time</th><th>Method</th><th>Status</th><th><span className="sr-only">Open</span></th></tr></thead><tbody>
        {rows.map(b => <tr key={b.id} onClick={() => open(b.id)}><td><span className="bwho"><span className="ini">{b.name[0]}</span><span><b>{b.name}</b><small>{b.company || b.email}</small></span></span></td><td>{b.services.join(', ')}</td><td><b>{short(b.start)}</b><small>{fmtTime(b.start)}</small></td><td><span className="via"><MeetIcon via={b.via} s={16} />{b.via}</span></td><td><Badge s={b.status} /></td><td><button className="sq" aria-label={`Open booking from ${b.name}`} onClick={e => { e.stopPropagation(); open(b.id) }}><Icon n="arrow" s={18} /></button></td></tr>)}
      </tbody></table></div> : <div className="none"><Icon n="call" s={40} w={1.5} /><p>{list.length ? 'No bookings match this filter.' : 'No bookings yet. New requests from the booking page will appear here.'}</p>{!list.length && <a className="btn amber" href="/book">Open the booking page</a>}</div>}
    </div>
  )
}

export function Cal({ list, open }) {
  const [d, setD] = useState(key(new Date())), on = k => list.filter(b => b.status !== 'cancelled' && key(new Date(b.start)) === k).sort((a, b) => a.start < b.start ? -1 : 1), day = on(d)
  return (
    <div className="panel cal"><Month onPick={(_, k) => setD(k)} cell={(_, k) => { const l = on(k); return { on: k === d, label: l.length ? `${l.length} bookings` : '', body: <span className="evs">{l.slice(0, 2).map(b => <i key={b.id} className={b.status}>{fmtTime(b.start)} {b.name.split(' ')[0]}</i>)}{l.length > 2 && <i>{l.length - 2} more</i>}</span> } }} />
      <div className="agenda"><h2>{fromKey(d).toLocaleDateString('en-GB', { weekday: 'long', day: 'numeric', month: 'long' })}</h2>{day.length ? day.map(b => <button key={b.id} onClick={() => open(b.id)}><b>{fmtTime(b.start)}</b><span>{b.name}<small>{b.services.join(', ')}</small></span><Badge s={b.status} /></button>) : <p>No bookings on this date.</p>}</div></div>
  )
}

export function Detail({ b, close }) {
  const r = useRef(null), [note, setNote] = useState(b.note)
  useEffect(() => { r.current.showModal() }, [])
  const st = s => run(db.updateBooking(b.id, { status: s }))
  const mail = `mailto:${b.email}?subject=${encodeURIComponent(`Your consultation with Hashtarg (${b.id})`)}&body=${encodeURIComponent(`Dear ${b.name},\n\nThank you for your booking. Your consultation is confirmed for ${fmtDate(b.start, b.tz)} at ${fmtTime(b.start, b.tz)} (${tzName(b.tz)}), by ${b.via}.\n\nKind regards,\nHashtarg`)}`
  return (
    <dialog ref={r} className="drawer" onClose={close} onClick={e => e.target === r.current && r.current.close()} aria-label={`Booking from ${b.name}`}><div>
      <header><div><small>{b.id}</small><h2>{b.name}</h2></div><Badge s={b.status} /><button className="sq" onClick={() => r.current.close()} aria-label="Close"><Icon n="close" s={18} /></button></header>
      <div className="big"><Icon n="call" s={34} w={1.6} /><p><b>{fmtDate(b.start)}</b>{fmtTime(b.start)}, {b.length} minutes by {b.via}{b.tz !== localTz && <small>Client's time: {fmtTime(b.start, b.tz)}, {short(b.start)} ({tzName(b.tz)})</small>}</p></div>
      <dl>{[['Services', b.services.join(', ')], ['Email', <a href={`mailto:${b.email}`}>{b.email}</a>], ['Phone', b.phone && <a href={`tel:${b.phone}`}>{b.phone}</a>], ['Company', b.company], ['Project details', b.details], ['Requested', `${short(b.created)}, ${fmtTime(b.created)}`], ['Came from', b.from], ['First page', b.first]].map(([l, v]) => v && <div key={l}><dt>{l}</dt><dd>{v}</dd></div>)}</dl>
      <label>Internal note<textarea rows="3" value={note} onChange={e => setNote(e.target.value)} onBlur={() => note !== b.note && run(db.updateBooking(b.id, { note }))} /></label>
      <div className="acts">
        {b.status === 'pending' && <button className="btn amber" onClick={() => st('confirmed')}>Confirm booking</button>}
        {b.status === 'confirmed' && <><a className="btn amber" href={mail}>Email confirmation</a><button className="btn line" onClick={() => st('completed')}>Mark as completed</button></>}
        {b.status === 'cancelled' || b.status === 'completed' ? <button className="btn line" onClick={() => st('pending')}>Reopen</button> : <button className="btn line" onClick={async () => await ask({ icon: 'close', title: 'Cancel this booking?', text: `The consultation with ${b.name} on ${fmtDate(b.start)} will be marked as cancelled. You can reopen it later.`, yes: 'Cancel booking', no: 'Keep booking' }) && st('cancelled')}>Cancel booking</button>}
        <button className="btn del" onClick={async () => await ask({ title: 'Delete this booking?', text: `The booking from ${b.name} on ${fmtDate(b.start)} will be deleted permanently. This cannot be undone.` }) && run(db.deleteBooking(b.id))}>Delete</button>
      </div></div></dialog>
  )
}

export const Skel = ({ n = 3 }) => <div className="skel" aria-hidden="true">{Array.from({ length: n }, (_, i) => <div key={i}><i style={{ width: '32%' }} /><i /><i style={{ width: '72%' }} /></div>)}</div>

export function Hours() {
  const [saved, err] = useLoad(db.getSettings, null)
  if (!saved) return <section className="panel wait" role="status">{err ? <><b>The availability could not be loaded</b><p>{err.message}</p><button className="btn amber" onClick={refresh}>Try again</button></> : <><p className="sr-only">Loading availability</p><Skel /></>}</section>
  return <HoursForm key={JSON.stringify(saved)} saved={saved} />
}
function HoursForm({ saved }) {
  const [s, set] = useState(saved), [date, setDate] = useState(''), [busy, setBusy] = useState(false), up = p => set({ ...s, ...p })
  const zones = Intl.supportedValuesOf?.('timeZone') || [DEFAULTS.tz, localTz], dirty = JSON.stringify(s) !== JSON.stringify(saved), bad = s.start >= s.end || !s.days.length
  return (
    <form className="panel hours" onSubmit={e => { e.preventDefault(); if (bad || busy) return; setBusy(true); run(db.saveSettings(s)).finally(() => setBusy(false)) }}>
      <fieldset><legend>Working days</legend><div className="seg">{[1, 2, 3, 4, 5, 6, 0].map(d => <button type="button" key={d} aria-pressed={s.days.includes(d)} onClick={() => up({ days: s.days.includes(d) ? s.days.filter(x => x !== d) : [...s.days, d] })}>{['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'][d]}</button>)}</div></fieldset>
      <div className="two"><label>Opens at<input type="time" required value={s.start} onChange={e => up({ start: e.target.value })} /></label><label>Closes at<input type="time" required value={s.end} onChange={e => up({ end: e.target.value })} /></label></div>
      <div className="two"><label>Your time zone<select value={s.tz} onChange={e => up({ tz: e.target.value })}>{[...new Set([s.tz, ...zones])].map(z => <option key={z} value={z}>{tzName(z)}</option>)}</select></label><label>Consultation length<select value={s.length} onChange={e => up({ length: +e.target.value })}>{[15, 30, 45, 60].map(n => <option key={n} value={n}>{n} minutes</option>)}</select></label></div>
      <div className="two"><label>Minimum notice<select value={s.notice} onChange={e => up({ notice: +e.target.value })}>{[2, 6, 12, 24, 48].map(n => <option key={n} value={n}>{n} hours</option>)}</select></label><label>Bookings open for<select value={s.horizon} onChange={e => up({ horizon: +e.target.value })}>{[14, 30, 60, 90].map(n => <option key={n} value={n}>Next {n} days</option>)}</select></label></div>
      <fieldset><legend>Unavailable dates</legend><div className="blk"><input type="date" aria-label="Date to block" value={date} onChange={e => setDate(e.target.value)} /><button type="button" className="btn line" disabled={!date || s.blocked.includes(date)} onClick={() => { up({ blocked: [...s.blocked, date].sort() }); setDate('') }}>Block date</button></div>
        <div className="tags">{s.blocked.map(d => <button type="button" key={d} onClick={() => up({ blocked: s.blocked.filter(x => x !== d) })} aria-label={`Unblock ${d}`}>{fromKey(d).toLocaleDateString('en-GB', { day: 'numeric', month: 'short', year: 'numeric' })}<Icon n="close" s={13} /></button>)}</div></fieldset>
      {bad && <p className="err" role="alert">{s.days.length ? 'Closing time must be later than opening time.' : 'Select at least one working day.'}</p>}
      <div className="acts"><button className="btn amber" disabled={!dirty || bad || busy}>Save availability</button><span role="status">{dirty ? 'Unsaved changes' : 'All changes saved'}</span></div>
    </form>
  )
}
