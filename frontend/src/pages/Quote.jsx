import { useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import { AnimatePresence, motion } from 'framer-motion'
import Icon from '../components/Icon'
import { PageHero, Reveal, Btn } from '../components/ui'
import { useContent, small } from '../content/content'
import { db } from '../booking/store'
import { origin } from '../lead'
import { Agree, fill } from '../components/Convert'
import './quote.css'

// A line from the admin panel in the form "Title: description".
const pair = x => { const i = x.indexOf(':'); return i < 0 ? [x.trim()] : [x.slice(0, i).trim(), x.slice(i + 1).trim()] }
const icons = ['doc', 'mail', 'check']
const ease = [.16, 1, .3, 1]

// Small drawings that show what each choice means. `i` is the position of the choice in its list.
const G = ({ w = 72, children }) => <svg className="qg" viewBox={`0 0 ${w} 48`} width={w} height="48" aria-hidden="true">{children}</svg>
const Slides = ({ i }) => { const n = [1, 2, 3, 5][i]; return <G>{Array.from({ length: n }, (_, k) => { const d = n - 1 - k; return <g key={k}><rect x={4 + d * 5} y={18 - d * 4} width="42" height="27" className={d ? '' : 'on'} />{!d && <path d="M10 26h16M10 32h24M10 38h11" />}</g> })}</G> }
const Dash = ({ i }) => <G>{[[[2, 4, 66, 40]], [[2, 4, 40, 40], [46, 4, 22, 18], [46, 26, 22, 18]], [[2, 4, 20, 18], [25, 4, 20, 18], [48, 4, 20, 18], [2, 26, 20, 18], [25, 26, 20, 18], [48, 26, 20, 18]]][Math.min(i, 2)].map(([x, y, w, h], k) => <g key={k}><rect x={x} y={y} width={w} height={h} className={k ? '' : 'on'} /><path d={`M${x + w * .2} ${y + h * .72}l${w * .2} ${-h * .22} ${w * .18} ${h * .1} ${w * .22} ${-h * .34}`} /></g>)}</G>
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
  const { services, work, pages, site, forms, quotePage: t } = useContent(), pre = new URLSearchParams(location.search).get('service')
  const [step, setStep] = useState(0), [sel, setSel] = useState(services.some(s => s.cat === pre) ? [pre] : []), [err, setErr] = useState(''), [busy, setBusy] = useState(false), [done, setDone] = useState(null)
  const [f, setF] = useState({ slides: '', data: '', ready: '', when: '', budget: '', use: [], name: '', email: '', company: '', phone: '', details: '' })
  const box = useRef(null), head = useRef(null)
  const put = k => v => setF(o => ({ ...o, [k]: v })), bind = k => ({ name: k, value: f[k], onChange: e => put(k)(e.target.value) })
  const flip = (l, x) => l.includes(x) ? l.filter(y => y !== x) : [...l, x]
  const slides = sel.some(c => /point|slides|deck/i.test(c)), data = sel.some(c => /excel|power bi|data/i.test(c)), chosen = services.filter(s => sel.includes(s.cat)) // a web portal needs neither question
  const size = [slides && f.slides, data && f.data].filter(Boolean).join(', '), uses = [...new Set(chosen.flatMap(s => s.fit))], use = f.use.filter(x => uses.includes(x))
  const sum = [[t.sumServices, sel.join(', '), 0, 'slides'], [t.sumSize, size, 1, 'dash'], [t.sumContent, f.ready, 1, 'doc'], [t.sumDeadline, f.when, 2, 'clock'], [t.sumBudget, f.budget, 2, 'bi']], n = sum.filter(x => x[1]).length
  // Four real projects for the summary: one per service at first, then work from the services selected.
  const own = sel.map(c => work.filter(w => w.c === c)), mix = sel.length ? [0, 1, 2, 3].flatMap(k => own.map(l => l[k]).filter(Boolean)) : services.map(s => work.find(w => w.c === s.cat)).filter(Boolean), fan = mix.slice(0, 4)

  const go = i => {
    if (i > 0 && !sel.length) { setErr(t.pickError); return }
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
    } catch (x) { setErr(x.status === 422 || x.status === 429 ? x.message : fill(t.failed, { email: site.email })) }
    setBusy(false)
  }

  if (done) return <PageHero title={t.doneTitle} hot={t.doneHot} text={fill(t.doneText, { name: done.name, email: done.email })}>
    <Reveal delay={.3}><p className="qref">{t.ref} <b>{done.id}</b></p><div className="row"><Btn to="/book" kind="amber" icon="call">{site.book}</Btn><Btn to="/portfolio" kind="line">{forms.viewWork}</Btn></div></Reveal></PageHero>

  return (
    <><PageHero title={pages.quote} hot={pages.quoteHot} text={pages.quoteText} />
      <div className="wrap"><div className="qbox" ref={box}>
        <form className="qmain" onSubmit={send}>
          <ol className="qprog">{[0, 1, 2, 3].map(i => t.steps[i] || '').map((s, i) => <li key={i} className={i < step ? 'ok' : ''} aria-current={i === step ? 'step' : undefined}><button type="button" disabled={i > step && !sel.length} onClick={() => go(i)}><i>{i < step ? <Icon n="check" s={14} /> : i + 1}</i><span>{s}</span></button></li>)}</ol>
          {err && <p className="err" role="alert">{err}</p>}
          <AnimatePresence mode="wait" initial={false}><motion.div key={step} className="qstep" initial={{ opacity: 0, x: 26 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -18 }} transition={{ duration: .32, ease }}>
            {step === 0 ? <>
              <h2 ref={head} tabIndex={-1}>{t.q1}</h2><p className="hint">{t.q1Hint}</p>
              <div className="qsvc">{services.map(s => { const on = sel.includes(s.cat); return (
                <button type="button" key={s.cat} aria-pressed={on} onClick={() => { setErr(''); setSel(l => flip(l, s.cat)) }}>
                  <span className="tile big"><Icon n={s.icon} s={34} /></span><i className="qck">{on && <Icon n="check" s={15} />}</i>
                  <b>{s.cat}</b><small>{s.fit.slice(0, 3).join(', ')}</small>
                </button>) })}</div>
            </> : step === 1 ? <>
              <h2 ref={head} tabIndex={-1}>{t.q2}</h2><p className="hint">{t.q2Hint}</p>
              {slides && <Choice label={t.slidesLabel} list={t.slides} v={f.slides} on={put('slides')} Art={Slides} />}
              {data && <Choice label={t.dashLabel} list={t.dash} v={f.data} on={put('data')} Art={Dash} />}
              <Choice label={t.readyLabel} list={t.ready.map(pair)} v={f.ready} on={put('ready')} Art={Doc} />
            </> : step === 2 ? <>
              <h2 ref={head} tabIndex={-1}>{t.q3}</h2><p className="hint">{t.q3Hint}</p>
              <Choice label={t.whenLabel} list={t.when} v={f.when} on={put('when')} Art={Days} />
              <Choice label={t.budgetLabel} list={t.budget} v={f.budget} on={put('budget')} Art={Bars} />
            </> : <>
              <h2 ref={head} tabIndex={-1}>{t.q4}</h2><p className="hint">{t.q4Hint}</p>
              <div className="qf"><label>{forms.name}<input required autoComplete="name" {...bind('name')} /></label><label>{forms.email}<input required type="email" autoComplete="email" {...bind('email')} /></label><label>{forms.company}<input autoComplete="organization" {...bind('company')} /></label><label>{t.phone}<input type="tel" autoComplete="tel" {...bind('phone')} /></label></div>
              <div className="qc"><h3>{t.purpose}</h3><div className="qtags" role="group" aria-label={t.purpose}>{uses.map(x => <button type="button" key={x} aria-pressed={use.includes(x)} onClick={() => put('use')(flip(f.use, x))}><Icon n={use.includes(x) ? 'check' : 'plus'} s={14} />{x}</button>)}</div></div>
              <label className="qd">{t.details}<textarea required rows="4" placeholder={t.detailsHint} {...bind('details')} /></label><Agree />
            </>}
          </motion.div></AnimatePresence>
          <div className="qact">{step > 0 && <Btn kind="line" icon={null} type="button" onClick={() => go(step - 1)}>{forms.back}</Btn>}<Btn kind="amber" type="submit" icon={step === 3 ? 'deliver' : 'arrow'} disabled={busy || !sel.length}>{step === 3 ? t.submit : forms.next}</Btn></div>
        </form>

        <div className="qside"><div className="qsum">
          <div className="qfan" aria-hidden="true"><AnimatePresence>{fan.map((w, k) => { const o = k - (fan.length - 1) / 2; return <motion.img key={w.img} src={small(w.img)} alt={`${w.t}, ${w.c} project`} decoding="async" style={{ zIndex: k }} initial={{ opacity: 0, y: 70, rotate: 0, x: '-50%' }} animate={{ opacity: 1, y: Math.abs(o) * 8, rotate: o * 7, x: `${-50 + o * 27}%` }} exit={{ opacity: 0, y: 60 }} transition={{ duration: .6, delay: k * .05, ease }} /> })}</AnimatePresence></div>
          <div className="qhead"><h2>{t.summary}</h2><span>{fill(t.count, { n, total: sum.length })}</span></div>
          <div className="qbar"><i style={{ transform: `scaleX(${n / sum.length})` }} /></div>
          <ul>{sum.map(([l, v, s, ic]) => <li key={l}><button type="button" onClick={() => go(s)} aria-label={`${l}: ${v || t.none}`}><Icon n={ic} s={22} /><span><small>{l}</small><b className={v ? '' : 'na'}>{v || t.none}</b></span>{v && <Icon n="check" s={16} />}</button></li>)}</ul>
          <p>{t.talk} <Link to="/book">{site.book}</Link></p></div></div>
      </div>
        <Reveal><ol className="qnext">{t.after.map(pair).map(([h, d], k) => <li key={k}><span className="tile"><Icon n={icons[k % icons.length]} s={24} /></span><div><h3>{h}</h3>{d && <p>{d}</p>}</div></li>)}</ol></Reveal>
      </div></>
  )
}
