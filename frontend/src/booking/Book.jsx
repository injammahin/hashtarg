import { useEffect, useMemo, useRef, useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import Icon from '../components/Icon'
import MeetIcon from '../components/MeetIcon'
import { Agree } from '../components/Convert'
import { origin } from '../lead'
import Ribbons from '../components/Ribbons'
import { Btn, Rise } from '../components/ui'
import { useContent } from '../content/content'
import { fits } from '../components/Chrome'
import Month from './Month'
import { db, useLoad, refresh, slotsFor, key, fmtDate, fmtTime, tzName, localTz, downloadIcs } from './store'
import './booking.css'

const STEPS = ['Service', 'Date and time', 'Your details'], VIA = ['Google Meet', 'Zoom', 'WhatsApp call']

export default function Book() {
  const { services, pages, site } = useContent()
  const q = new URLSearchParams(location.search).get('service')
  const [step, setStep] = useState(0), [svc, setSvc] = useState(services.some(s => s.cat === q) ? [q] : [])
  const [day, setDay] = useState(null), [slot, setSlot] = useState(null), [via, setVia] = useState(VIA[0])
  const [f, setF] = useState({ name: '', email: '', company: '', phone: '', details: '' })
  const [done, setDone] = useState(null), [err, setErr] = useState(''), [busy, setBusy] = useState(false)
  const [free, down] = useLoad(db.getAvailability, null), set = free?.settings, taken = free?.taken
  const head = useRef(null), first = useRef(true)
  useEffect(() => { if (first.current) { first.current = false; return } head.current?.focus({ preventScroll: true }) }, [step, done])

  const today = new Date(), last = set && new Date(Date.now() + set.horizon * 864e5)
  const open = useMemo(() => {
    const m = {}
    if (set) for (let i = 0; i <= set.horizon; i++) { const d = new Date(today.getFullYear(), today.getMonth(), today.getDate() + i), s = slotsFor(d, set, taken); if (s.length) m[key(d)] = s }
    return m
  }, [set, taken]) // eslint-disable-line
  const slots = day ? open[day] || [] : []
  const groups = [['Morning', slots.filter(s => new Date(s).getHours() < 12)], ['Afternoon', slots.filter(s => { const h = new Date(s).getHours(); return h >= 12 && h < 17 })], ['Evening', slots.filter(s => new Date(s).getHours() >= 17)]].filter(g => g[1].length)
  const bind = n => ({ name: n, value: f[n], onChange: e => setF({ ...f, [n]: e.target.value }) })
  const tog = c => setSvc(s => s.includes(c) ? s.filter(x => x !== c) : [...s, c])

  const submit = async e => {
    e.preventDefault(); setBusy(true); setErr('')
    try { setDone(await db.createBooking({ ...f, services: svc, via, start: slot, tz: localTz, ...origin() })) }
    catch (x) {
      if (x.status === 409) { refresh(); setSlot(null); setStep(1); setErr('That time is no longer available. Please select another.') }
      else setErr(x.status === 422 || x.status === 429 ? x.message : `Your booking could not be saved. Please try again, or write to ${site.email}.`)
    }
    setBusy(false)
  }

  return (
    <section className="book"><Ribbons /><div className="wrap">
      <Rise as="h1" text={done ? 'Consultation requested' : pages.book} key={done ? 1 : 0} hot={done ? 'requested' : pages.bookHot} />
      <div className="bk">
        <aside className="sum"><h2>Consultation</h2><p>{pages.bookText}</p>
          <ul>
            <li><Icon n="clock" s={24} /><span><small>Duration</small>{set?.length ?? 30} minutes, free of charge</span></li>
            <li className={svc.length ? '' : 'na'}><Icon n="slides" s={24} /><span><small>Service</small>{svc.join(', ') || 'Not selected yet'}</span></li>
            <li className={slot ? '' : 'na'}><Icon n="call" s={24} /><span><small>Date and time</small>{slot ? <>{fmtDate(slot)}<br />{fmtTime(slot)}</> : 'Not selected yet'}</span></li>
            <li><Icon n="globe" s={24} /><span><small>Time zone</small>{tzName(localTz)}</span></li>
          </ul></aside>
        <div className="main">
          {!done && <ol className="prog">{STEPS.map((s, i) => <li key={s} className={i < step ? 'ok' : ''} aria-current={i === step ? 'step' : undefined}><button type="button" disabled={i >= step} onClick={() => setStep(i)}><i>{i < step ? <Icon n="check" s={14} /> : i + 1}</i>{s}</button></li>)}</ol>}
          {err && <p className="err" role="alert">{err}</p>}
          <AnimatePresence mode="wait"><motion.div key={done ? 'done' : step} initial={{ opacity: 0, x: 28 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }} transition={{ duration: .35, ease: [.16, 1, .3, 1] }}>
            {done ? <div className="done-b">
              <svg className="tick" viewBox="0 0 80 80" aria-hidden="true"><motion.rect x="4" y="4" width="72" height="72" rx="5" initial={{ pathLength: 0 }} animate={{ pathLength: 1 }} transition={{ duration: .9 }} /><motion.path d="m24 41 12 12 21-25" initial={{ pathLength: 0 }} animate={{ pathLength: 1 }} transition={{ duration: .5, delay: .7 }} /></svg>
              <h2 ref={head} tabIndex={-1}>Thank you, {done.name.split(' ')[0]}</h2>
              <p>Your request for {fmtDate(done.start)} at {fmtTime(done.start)} has been recorded. We will contact you at {done.email} to confirm the meeting.</p>
              <p className="ref">Booking reference <b>{done.id}</b></p>
              <div className="row"><Btn kind="amber" icon="call" type="button" onClick={() => downloadIcs(done)}>Add to calendar</Btn><Btn to="/portfolio" kind="line">View our work</Btn></div>
            </div> : step === 0 ? <>
              <h2 ref={head} tabIndex={-1}>Which services do you require?</h2><p className="hint">Select one or more.</p>
              <div className="opts">{services.map(s => <button type="button" key={s.cat} aria-pressed={svc.includes(s.cat)} onClick={() => tog(s.cat)}><span className="tile big"><Icon n={s.icon} s={34} w={1.6} /></span><span><b>{s.title}</b><small>{fits(s)}</small></span><i className="ckb"><Icon n="check" s={15} /></i></button>)}</div>
              <div className="act"><Btn kind="amber" type="button" disabled={!svc.length} onClick={() => setStep(1)}>Continue</Btn></div>
            </> : step === 1 ? <>
              <h2 ref={head} tabIndex={-1}>Select a date and time</h2><p className="hint">Times are shown in your time zone, {tzName(localTz)}.</p>
              <div className="when">{!set && down && <p className="err" role="alert">The calendar could not be loaded. <button type="button" onClick={refresh}>Try again</button></p>}{set && <Month min={today} max={last} start={day ? new Date(day + 'T00:00') : undefined} onPick={(d, k) => { setDay(k); setSlot(null); setErr('') }} cell={(d, k) => ({ off: !open[k], on: k === day, label: open[k] ? `${open[k].length} times available` : 'unavailable' })} />}
                <div className="slots" data-lenis-prevent aria-live="polite">{!day ? <div className="none"><Icon n="clock" s={34} w={1.6} /><p>Select a date to view the available times.</p></div>
                  : <motion.div key={day} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: .35 }}><b>{new Date(day + 'T00:00').toLocaleDateString('en-GB', { weekday: 'long', day: 'numeric', month: 'long' })}</b>
                    {groups.length ? groups.map(([g, l]) => <div key={g}><small>{g}</small><div>{l.map(s => <button type="button" key={s} aria-pressed={s === slot} onClick={() => setSlot(s)}>{fmtTime(s)}</button>)}</div></div>) : <p>No times remain on this date. Please select another.</p>}</motion.div>}</div></div>
              <div className="act"><Btn kind="line" icon={null} type="button" onClick={() => setStep(0)}>Back</Btn><Btn kind="amber" type="button" disabled={!slot} onClick={() => setStep(2)}>Continue</Btn></div>
            </> : <form onSubmit={submit}>
              <div><h2 ref={head} tabIndex={-1}>Your details</h2><p className="hint">We use this information only to prepare for and confirm the meeting.</p></div>
              <div className="two"><label>Full name<input required autoComplete="name" {...bind('name')} /></label><label>Business email<input required type="email" autoComplete="email" {...bind('email')} /></label></div>
              <div className="two"><label>Company (optional)<input autoComplete="organization" {...bind('company')} /></label><label>{via === VIA[2] ? 'WhatsApp number' : 'Phone (optional)'}<input type="tel" required={via === VIA[2]} autoComplete="tel" {...bind('phone')} /></label></div>
              <fieldset><legend>Preferred meeting method</legend><div className="seg">{VIA.map(v => <label key={v}><input type="radio" name="via" checked={via === v} onChange={() => setVia(v)} /><span><MeetIcon via={v} />{v}</span></label>)}</div></fieldset>
              <label>Project details (optional)<textarea rows="4" placeholder="Objective, scope and deadline" {...bind('details')} /></label><Agree />
              <div className="act"><Btn kind="line" icon={null} type="button" onClick={() => setStep(1)}>Back</Btn><Btn kind="amber" type="submit" icon="call" disabled={busy}>Confirm booking</Btn></div>
            </form>}
          </motion.div></AnimatePresence>
        </div>
      </div>
    </div></section>
  )
}
