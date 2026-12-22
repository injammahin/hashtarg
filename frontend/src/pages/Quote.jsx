import { useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import { AnimatePresence, motion } from 'framer-motion'
import Icon from '../components/Icon'
import { PageHero, Reveal, Btn } from '../components/ui'
import { useContent, small } from '../content/content'
import { db } from '../booking/store'
import { origin } from '../lead'
import { Agree } from '../components/Convert'
import './quote.css'

const STEPS = ['Services', 'Scope', 'Timing and budget', 'Your details']
const SLIDES = ['Up to 10 slides', '11 to 25 slides', '26 to 50 slides', 'More than 50 slides']
const DASH = ['One dashboard', 'Two or three dashboards', 'Four or more dashboards']
const READY = [['Content is ready', 'Text and data are final'], ['Partly prepared', 'Some material is available'], ['Support needed with content', 'We help structure and write it']]
const WHEN = ['Within 3 days', 'Within 1 week', 'Within 2 to 4 weeks', 'Flexible']
const BUDGET = ['Under $250', '$250 to $1,000', '$1,000 to $5,000', 'More than $5,000', 'Not decided']
const ease = [.16, 1, .3, 1]

// Small drawings that show what each choice means. `i` is the position of the choice in its list.
const G = ({ w = 72, children }) => <svg className="qg" viewBox={`0 0 ${w} 48`} width={w} height="48" aria-hidden="true">{children}</svg>
const Slides = ({ i }) => { const n = [1, 2, 3, 5][i]; return <G>{Array.from({ length: n }, (_, k) => { const d = n - 1 - k; return <g key={k}><rect x={4 + d * 5} y={18 - d * 4} width="42" height="27" className={d ? '' : 'on'} />{!d && <path d="M10 26h16M10 32h24M10 38h11" />}</g> })}</G> }
const Dash = ({ i }) => <G>{[[[2, 4, 66, 40]], [[2, 4, 40, 40], [46, 4, 22, 18], [46, 26, 22, 18]], [[2, 4, 20, 18], [25, 4, 20, 18], [48, 4, 20, 18], [2, 26, 20, 18], [25, 26, 20, 18], [48, 26, 20, 18]]][i].map(([x, y, w, h], k) => <g key={k}><rect x={x} y={y} width={w} height={h} className={k ? '' : 'on'} /><path d={`M${x + w * .2} ${y + h * .72}l${w * .2} ${-h * .22} ${w * .18} ${h * .1} ${w * .22} ${-h * .34}`} /></g>)}</G>
const Doc = ({ i }) => <G w={48}><path d="M8 3h22l10 10v32H8z" className="pg" /><path d="M30 3v10h10" className="pg" />{[20, 26, 32, 38].map((y, k) => <path key={y} d={`M14 ${y}h${k === 3 ? 12 : 20}`} className={k < [4, 2, 0][i] ? '' : 'off'} />)}</G>
const Days = ({ i }) => <G w={92}>{Array.from({ length: 28 }, (_, k) => <circle key={k} cx={6 + k % 7 * 13} cy={6 + Math.floor(k / 7) * 12} r="3.4" className={i === 3 ? 'ring' : k < [3, 7, 28][i] ? 'fill' : ''} />)}</G>
const Bars = ({ i }) => <G w={60}>{[14, 23, 33, 43].map((h, k) => <rect key={k} x={3 + k * 14} y={46 - h} width="10" height={h} className={i === 4 ? 'dash' : k <= i ? 'fill' : ''} />)}</G>

function Choice({ label, list, v, on, Art, cols }) {
  return <div className="qc"><h3>{label}</h3><div className="qopts" style={{ '--c': cols || list.length }} role="group" aria-label={label}>{list.map((x, i) => {
    const [t, d] = [].concat(x)
    return <button type="button" key={t} aria-pressed={v === t} onClick={() => on(v === t ? '' : t)}><Art i={i} /><b>{t}</b>{d && <small>{d}</small>}</button>
  })}</div></div>
}

export default function Quote() {
  const { services, work, pages, site } = useContent(), pre = new URLSearchParams(location.search).get('service')
  const [step, setStep] = useState(0), [sel, setSel] = useState(services.some(s => s.cat === pre) ? [pre] : []), [err, setErr] = useState(''), [busy, setBusy] = useState(false), [done, setDone] = useState(null)
  const [f, setF] = useState({ slides: '', data: '', ready: '', when: '', budget: '', use: [], name: '', email: '', company: '', phone: '', details: '' })
  const box = useRef(null), head = useRef(null)
  const put = k => v => setF(o => ({ ...o, [k]: v })), bind = k => ({ name: k, value: f[k], onChange: e => put(k)(e.target.value) })
  const flip = (l, x) => l.includes(x) ? l.filter(y => y !== x) : [...l, x]
  const slides = sel.some(c => /point|slides|deck/i.test(c)), data = sel.some(c => /excel|power bi|data/i.test(c)) // a web portal needs neither question, chosen = services.filter(s => sel.includes(s.cat))
  const size = [slides && f.slides, data && f.data].filter(Boolean).join(', '), uses = [...new Set(chosen.flatMap(s => s.fit))], use = f.use.filter(x => uses.includes(x))
  const sum = [['Services', sel.join(', '), 0, 'slides'], ['Size', size, 1, 'dash'], ['Content', f.ready, 1, 'doc'], ['Deadline', f.when, 2, 'clock'], ['Budget', f.budget, 2, 'bi']], n = sum.filter(x => x[1]).length
  // Four real projects for the summary: one per service at first, then work from the services selected.
  const own = sel.map(c => work.filter(w => w.c === c)), mix = sel.length ? [0, 1, 2, 3].flatMap(k => own.map(l => l[k]).filter(Boolean)) : services.map(s => work.find(w => w.c === s.cat)).filter(Boolean), fan = mix.slice(0, 4)

  const go = i => {
    if (i > 0 && !sel.length) { setErr('Please select at least one service.'); return }
    setErr(''); setStep(i)
    setTimeout(() => {
      head.current?.focus({ preventScroll: true })
      const y = box.current.getBoundingClientRect().top
      if (y < 60 || y > innerHeight * .5) window.__lenis ? window.__lenis.scrollTo(box.current, { offset: -100 }) : scrollTo(0, y + scrollY - 100)
    }, 380)
  }
  const send = async e => {
    e.preventDefault()
    if (step < 3) return go(step + 1)
    setBusy(true)
    try {
      const { name, email, company, phone, details, ready, when, budget } = f
      setDone(await db.createQuote({ name, email, company, phone, details, services: sel, size, ready, when, budget, use: use.join(', '), ...origin() }))
      window.__lenis ? window.__lenis.scrollTo(0, { immediate: true }) : scrollTo(0, 0)
    } catch (x) { setErr(x.status === 422 || x.status === 429 ? x.message : `Your request could not be sent. Please try again, or write to ${site.email}.`) }
    setBusy(false)
  }

  if (done) return <PageHero title="Your request has been received" hot="received" text={`Thank you, ${done.name}. We will review your requirements and send a quotation to ${done.email}.`}>
    <Reveal delay={.3}><p className="qref">Reference <b>{done.id}</b></p><div className="row"><Btn to="/book" kind="amber" icon="call">{site.book}</Btn><Btn to="/portfolio" kind="line">View our work</Btn></div></Reveal></PageHero>

  return (
    <><PageHero title={pages.quote} hot={pages.quoteHot} text={pages.quoteText} />
      <div className="wrap"><div className="qbox" ref={box}>
        <form className="qmain" onSubmit={send}>
          <ol className="qprog">{STEPS.map((s, i) => <li key={s} className={i < step ? 'ok' : ''} aria-current={i === step ? 'step' : undefined}><button type="button" disabled={i > step && !sel.length} onClick={() => go(i)}><i>{i < step ? <Icon n="check" s={14} /> : i + 1}</i><span>{s}</span></button></li>)}</ol>
          {err && <p className="err" role="alert">{err}</p>}
          <AnimatePresence mode="wait" initial={false}><motion.div key={step} className="qstep" initial={{ opacity: 0, x: 26 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -18 }} transition={{ duration: .32, ease }}>
            {step === 0 ? <>
              <h2 ref={head} tabIndex={-1}>Which services do you require?</h2><p className="hint">Select one or more.</p>
              <div className="qsvc">{services.map(s => { const on = sel.includes(s.cat); return (
                <button type="button" key={s.cat} aria-pressed={on} onClick={() => { setErr(''); setSel(l => flip(l, s.cat)) }}>
                  <span className="tile big"><Icon n={s.icon} s={34} /></span><i className="qck">{on && <Icon n="check" s={15} />}</i>
                  <b>{s.cat}</b><small>{s.fit.slice(0, 3).join(', ')}</small>
                </button>) })}</div>
            </> : step === 1 ? <>
              <h2 ref={head} tabIndex={-1}>How large is the project?</h2><p className="hint">An estimate is sufficient. Skip anything you are not sure about.</p>
              {slides && <Choice label="Number of slides" list={SLIDES} v={f.slides} on={put('slides')} Art={Slides} />}
              {data && <Choice label="Number of dashboards" list={DASH} v={f.data} on={put('data')} Art={Dash} />}
              <Choice label="Your content" list={READY} v={f.ready} on={put('ready')} Art={Doc} />
            </> : step === 2 ? <>
              <h2 ref={head} tabIndex={-1}>When do you need it, and what is the budget?</h2><p className="hint">This helps us recommend a suitable scope.</p>
              <Choice label="Deadline" list={WHEN} v={f.when} on={put('when')} Art={Days} />
              <Choice label="Budget" list={BUDGET} v={f.budget} on={put('budget')} Art={Bars} />
            </> : <>
              <h2 ref={head} tabIndex={-1}>Where should we send the quotation?</h2><p className="hint">We use these details only to reply to your request.</p>
              <div className="qf"><label>Full name<input required autoComplete="name" {...bind('name')} /></label><label>Business email<input required type="email" autoComplete="email" {...bind('email')} /></label><label>Company (optional)<input autoComplete="organization" {...bind('company')} /></label><label>Phone or WhatsApp (optional)<input type="tel" autoComplete="tel" {...bind('phone')} /></label></div>
              <div className="qc"><h3>Purpose (optional)</h3><div className="qtags" role="group" aria-label="Purpose">{uses.map(x => <button type="button" key={x} aria-pressed={use.includes(x)} onClick={() => put('use')(flip(f.use, x))}><Icon n={use.includes(x) ? 'check' : 'plus'} s={14} />{x}</button>)}</div></div>
              <label className="qd">Project details<textarea required rows="4" placeholder="Audience, objective and any specific requirements" {...bind('details')} /></label><Agree />
            </>}
          </motion.div></AnimatePresence>
          <div className="qact">{step > 0 && <Btn kind="line" icon={null} type="button" onClick={() => go(step - 1)}>Back</Btn>}<Btn kind="amber" type="submit" icon={step === 3 ? 'deliver' : 'arrow'} disabled={busy || !sel.length}>{step === 3 ? 'Submit request' : 'Continue'}</Btn></div>
        </form>

        <div className="qside"><div className="qsum">
          <div className="qfan" aria-hidden="true"><AnimatePresence>{fan.map((w, k) => { const o = k - (fan.length - 1) / 2; return <motion.img key={w.img} src={small(w.img)} alt="" decoding="async" style={{ zIndex: k }} initial={{ opacity: 0, y: 70, rotate: 0, x: '-50%' }} animate={{ opacity: 1, y: Math.abs(o) * 8, rotate: o * 7, x: `${-50 + o * 27}%` }} exit={{ opacity: 0, y: 60 }} transition={{ duration: .6, delay: k * .05, ease }} /> })}</AnimatePresence></div>
          <div className="qhead"><h2>Your request</h2><span>{n} of {sum.length}</span></div>
          <div className="qbar"><i style={{ transform: `scaleX(${n / sum.length})` }} /></div>
          <ul>{sum.map(([l, v, s, ic]) => <li key={l}><button type="button" onClick={() => go(s)} aria-label={`${l}: ${v || 'not selected'}. Edit`}><Icon n={ic} s={22} /><span><small>{l}</small><b className={v ? '' : 'na'}>{v || 'Not selected'}</b></span>{v && <Icon n="check" s={16} />}</button></li>)}</ul>
          <p>Prefer to talk first? <Link to="/book">{site.book}</Link></p></div></div>
      </div>
        <Reveal><ol className="qnext">{[['doc', 'We review your request', 'Your requirements are read by the people who will do the work.'], ['mail', 'You receive a quotation', 'It sets out a clear scope, timeline and price.'], ['check', 'You decide', 'Work begins only after you approve the quotation.']].map(([i, t, d]) => <li key={t}><span className="tile"><Icon n={i} s={24} /></span><div><h3>{t}</h3><p>{d}</p></div></li>)}</ol></Reveal>
      </div></>
  )
}
