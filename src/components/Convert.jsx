import { useEffect, useState } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { AnimatePresence, motion } from 'framer-motion'
import { FontAwesomeIcon as Fa } from '@fortawesome/react-fontawesome'
import { faWhatsapp } from '@fortawesome/free-brands-svg-icons'
import Icon from './Icon'
import Ribbons from './Ribbons'
import { Btn, Reveal, Rise } from './ui'
import { useContent } from '../content/content'
import { metaFor, pairs } from '../content/seo'
import { SITE } from '../content/md'
import { db } from '../booking/store'
import { GA, answer, consent, origin } from '../lead'
import './convert.css'

export const Agree = () => <p className="agree">By sending this form you accept our <Link to="/terms-and-conditions">terms</Link> and <Link to="/privacy-policy">privacy policy</Link>.</p>

// Short enquiry form, shown beside the closing invitation on every page.
export function LeadForm({ service = '' }) {
  const { services, site } = useContent(), [svc, setSvc] = useState(service), [st, setSt] = useState('')
  const send = async e => {
    e.preventDefault()
    const { website, ...d } = Object.fromEntries(new FormData(e.target))
    if (website) return setSt('done') // hidden field, filled in only by automated programs
    setSt('busy')
    try { await db.createQuote({ ...d, kind: 'enquiry', services: [svc || 'To be confirmed'], ...origin() }); setSt('done') } catch { setSt('err') }
  }
  if (st === 'done') return <div className="lform ok" role="status"><span className="tile big"><Icon n="check" s={30} /></span><h3>Thank you. We have your enquiry.</h3><p>We will reply by email. To speak sooner, choose a time that suits you.</p><Btn to="/book" kind="amber" icon="call">{site.book}</Btn></div>
  return (
    <form className="lform" onSubmit={send}>
      <h3>Tell us about your project</h3><p>Three short details are enough to begin.</p>
      <div className="lsvc" role="group" aria-label="Service">{services.map(s => <button type="button" key={s.cat} aria-pressed={svc === s.cat} onClick={() => setSvc(svc === s.cat ? '' : s.cat)}><Icon n={s.icon} s={22} />{s.cat}</button>)}</div>
      <div className="lrow"><label>Name<input name="name" required autoComplete="name" /></label><label>Business email<input name="email" type="email" required autoComplete="email" /></label></div>
      <label>What do you need?<textarea name="details" required rows="3" placeholder="For example: a 15-slide investor deck by 20 March" /></label>
      <input className="hp" name="website" tabIndex={-1} autoComplete="off" aria-hidden="true" />
      {st === 'err' && <p className="err" role="alert">Your enquiry could not be sent. Please try again, or write to {site.email}.</p>}
      <Btn kind="amber" type="submit" icon="deliver" disabled={st === 'busy'}>Send enquiry</Btn><Agree />
    </form>
  )
}

// Closing invitation: the offer on the left, a short form on the right.
export function CTA({ service }) {
  const { cta, site, hero } = useContent()
  return (
    <section className="cta two-col" id="enquiry"><Ribbons /><div className="wrap">
      <div><Rise text={cta.title} hot={cta.hot} /><Reveal delay={.1}><p className="lead">{cta.text}</p>
        <ul className="sure">{[`Rated ${hero.rating} ${hero.t1}`, 'Scope and price agreed before work begins', 'No obligation after the consultation'].map(x => <li key={x}><Icon n="check" s={20} />{x}</li>)}</ul>
        <div className="row"><Btn to="/book" kind="ink" icon="call">{site.book}</Btn></div></Reveal></div>
      <Reveal delay={.15}><LeadForm service={service} /></Reveal>
    </div></section>
  )
}

export function Faq({ list }) {
  const l = pairs(list), { site } = useContent()
  if (!l.length) return null
  return (
    <section className="wrap sec faqs">
      <div><Rise text="Frequently asked questions" /><Reveal delay={.1}><p>Another question? Ask us in a free consultation.</p><Btn to="/book" kind="line" icon="call">{site.book}</Btn></Reveal></div>
      <div>{l.map((x, i) => <details key={x.q} name="faq" open={i === 0}><summary>{x.q}<Icon n="plus" s={20} /></summary><p>{x.a}</p></details>)}</div>
    </section>
  )
}

// Invitation inside an article, matched to its subject.
export function Inline({ s }) {
  const { site } = useContent()
  return <div className="inl"><span className="tile big"><Icon n={s.icon} s={30} /></span><div><b>Would you like this done for you?</b><p>Our team prepares {s.word} for business clients. Tell us what you need and receive a clear scope and price.</p></div><Btn to={`/get-a-quote?service=${encodeURIComponent(s.cat)}`} kind="amber">{site.quote}</Btn></div>
}

const FORMS = ['/book', '/get-a-quote', '/contact'], LEGAL = ['/privacy-policy', '/terms-and-conditions']

// Phone: actions that stay at the bottom of the screen. Computer: one quiet invitation per visit, well into the page.
export function Prompts() {
  const { site } = useContent(), path = useLocation().pathname.replace(/\/+$/, ''), off = FORMS.includes(path), num = site.whatsapp.replace(/\D/g, '')
  const [down, setDown] = useState(false), [card, setCard] = useState(false), [ask, setAsk] = useState(() => !!GA && !consent())
  useEffect(() => {
    let seen = false
    try { seen = !!sessionStorage.getItem('hashtarg.nudge') } catch { /* storage blocked */ }
    const f = () => {
      const at = scrollY / Math.max(1, document.documentElement.scrollHeight - innerHeight)
      setDown(scrollY > 500)
      if (at > .86) setCard(false)
      if (seen || off || LEGAL.includes(path) || scrollY < 1600 || at < .45 || at > .8) return
      seen = true; setCard(true)
      try { sessionStorage.setItem('hashtarg.nudge', '1') } catch { /* storage blocked */ }
    }
    setCard(false); f(); addEventListener('scroll', f, { passive: true })
    return () => removeEventListener('scroll', f)
  }, [path, off])
  const reply = v => { answer(v); setAsk(false) }
  return (
    <>
      {!off && <div className={`mbar ${down && !ask ? 'on' : ''}`}><Link className="btn amber" to="/get-a-quote">{site.quote}</Link><Link className="btn line" to="/book">Free consultation</Link>{num && <a className="sq" href={`https://wa.me/${num}?text=${encodeURIComponent(site.waText)}`} target="_blank" rel="noreferrer" aria-label={site.waLabel}><Fa icon={faWhatsapp} /></a>}</div>}
      <AnimatePresence>{card && !ask && (
        <motion.aside className="nudge" aria-label="Free consultation" initial={{ opacity: 0, y: 40 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: 30 }} transition={{ duration: .6, ease: [.16, 1, .3, 1] }}>
          <button className="nx" aria-label="Close" onClick={() => setCard(false)}><Icon n="close" s={18} /></button><Icon n="call" s={30} />
          <b>Not sure where to begin?</b><p>Discuss your project with us for 30 minutes, free of charge.</p><Btn to="/book" kind="amber">Choose a time</Btn>
        </motion.aside>)}</AnimatePresence>
      {ask && <div className="consent" role="region" aria-label="Analytics consent"><p>May we use analytics cookies to understand how this website is used? <Link to="/privacy-policy">Privacy policy</Link></p><div><button className="btn line" onClick={() => reply('no')}>Decline</button><button className="btn line" onClick={() => reply('yes')}>Accept</button></div></div>}
    </>
  )
}

// Keeps the title, description, canonical address and structured data correct while visitors move between pages.
export function Seo() {
  const path = useLocation().pathname, c = useContent()
  useEffect(() => {
    const m = metaFor(path, c), h = document.head
    const tag = (sel, name, attrs) => { let e = h.querySelector(sel); if (!e) h.append(e = document.createElement(name)); Object.entries(attrs).forEach(([k, v]) => e.setAttribute(k, v)) }
    const meta = (a, n, v) => tag(`meta[${a}="${n}"]`, 'meta', { [a]: n, content: v })
    h.querySelectorAll('script[type="application/ld+json"]').forEach(x => x.remove())
    if (!m) { document.title = 'Page not found | Hashtarg'; h.querySelector('link[rel=canonical]')?.remove(); return meta('name', 'robots', 'noindex') }
    h.querySelector('meta[name=robots]')?.remove()
    const img = SITE + (/^\//.test(m.img || '') ? m.img : '/og.jpg')
    document.title = m.title; tag('link[rel=canonical]', 'link', { rel: 'canonical', href: SITE + m.path })
    meta('name', 'description', m.text); meta('property', 'og:title', m.title); meta('property', 'og:description', m.text); meta('property', 'og:url', SITE + m.path); meta('property', 'og:type', m.type || 'website'); meta('property', 'og:image', img)
    if (m.ld) h.append(Object.assign(document.createElement('script'), { type: 'application/ld+json', textContent: JSON.stringify(m.ld) }))
  }, [path, c])
  return null
}
