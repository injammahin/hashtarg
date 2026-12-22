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
import { inline } from '../content/md'
import { SITE } from '../content/md'
import { db } from '../booking/store'
import { GA, answer, consent, origin } from '../lead'
import './convert.css'

// Text with [links](/address), as written in the admin panel.
export const Linked = ({ t }) => inline(t || '').map((x, i) => x.k === 'a' ? (x.h.startsWith('/') ? <Link key={i} to={x.h}>{x.t}</Link> : <a key={i} href={x.h}>{x.t}</a>) : x.k === 'b' ? <b key={i}>{x.t}</b> : x.k === 'i' ? <em key={i}>{x.t}</em> : x.t)
export const Agree = () => <p className="agree"><Linked t={useContent().forms.agree} /></p>
// Fills in {name} and the other values of a text from the admin panel.
export const fill = (t, v) => (t || '').replace(/\{(\w+)\}/g, (m, k) => k in v ? v[k] : m)

// Short enquiry form, shown beside the closing invitation on every page.
export function LeadForm({ service = '' }) {
  const { services: all, site, cta, forms } = useContent(), own = all.find(o => o.cat === service)?.own, services = service ? all.filter(o => !!o.own === !!own) : all, [svc, setSvc] = useState(service), [st, setSt] = useState('')
  const send = async e => {
    e.preventDefault()
    const { website, ...d } = Object.fromEntries(new FormData(e.target))
    if (website) return setSt('done') // hidden field, filled in only by automated programs
    setSt('busy')
    try { await db.createQuote({ ...d, kind: 'enquiry', services: [svc || 'To be confirmed'], ...origin() }); setSt('done') } catch { setSt('err') }
  }
  if (st === 'done') return <div className="lform ok" role="status"><span className="tile big"><Icon n="check" s={30} /></span><h3>{cta.thanks}</h3><p>{cta.thanksText}</p><Btn to="/book" kind="amber" icon="call">{site.book}</Btn></div>
  return (
    <form className="lform" onSubmit={send}>
      <h3>{cta.form}</h3><p>{cta.formText}</p>
      <div className="lsvc" role="group" aria-label={cta.serviceLabel}>{services.map(s => <button type="button" key={s.cat} aria-pressed={svc === s.cat} onClick={() => setSvc(svc === s.cat ? '' : s.cat)}><Icon n={s.icon} s={22} />{s.cat}</button>)}</div>
      <div className="lrow"><label>{cta.nameLabel}<input name="name" required autoComplete="name" /></label><label>{forms.email}<input name="email" type="email" required autoComplete="email" /></label></div>
      <label>{cta.detailsLabel}<textarea name="details" required rows="3" placeholder={cta.detailsHint} /></label>
      <input className="hp" name="website" tabIndex={-1} autoComplete="off" aria-hidden="true" />
      {st === 'err' && <p className="err" role="alert">{fill(forms.failed, { email: site.email })}</p>}
      <Btn kind="amber" type="submit" icon="deliver" disabled={st === 'busy'}>{cta.formBtn}</Btn><Agree />
    </form>
  )
}

// Closing invitation: the offer on the left, a short form on the right.
export function CTA({ service }) {
  const { cta, site } = useContent()
  return (
    <section className="cta two-col" id="enquiry"><Ribbons /><div className="wrap">
      <div><Rise text={cta.title} hot={cta.hot} /><Reveal delay={.1}><p className="lead">{cta.text}</p>
        <ul className="sure">{cta.points.map(x => <li key={x}><Icon n="check" s={20} />{x}</li>)}</ul>
        <div className="row"><Btn to="/book" kind="ink" icon="call">{site.book}</Btn></div></Reveal></div>
      <Reveal delay={.15}><LeadForm service={service} /></Reveal>
    </div></section>
  )
}

export function Faq({ list }) {
  const l = pairs(list), { site, home } = useContent()
  if (!l.length) return null
  return (
    <section className="wrap sec faqs">
      <div><Rise text={home.faq} /><Reveal delay={.1}><p>{home.faqText}</p><Btn to="/book" kind="line" icon="call">{site.book}</Btn></Reveal></div>
      <div>{l.map((x, i) => <details key={x.q} name="faq" open={i === 0}><summary>{x.q}<Icon n="plus" s={20} /></summary><p>{x.a}</p></details>)}</div>
    </section>
  )
}

// Invitation inside an article, matched to its subject.
export function Inline({ s }) {
  const { site, blogPage: t } = useContent()
  return <div className="inl"><span className="tile big"><Icon n={s.icon} s={30} /></span><div><b>{t.inlineTitle}</b><p>{fill(t.inlineText, { service: s.word })}</p></div><Btn to={`/get-a-quote?service=${encodeURIComponent(s.cat)}`} kind="amber">{site.quote}</Btn></div>
}

const FORMS = ['/book', '/get-a-quote', '/contact'], LEGAL = ['/privacy-policy', '/terms-and-conditions']

// Phone: actions that stay at the bottom of the screen. Computer: one quiet invitation per visit, well into the page.
export function Prompts() {
  const { site, labels } = useContent(), path = useLocation().pathname.replace(/\/+$/, ''), off = FORMS.includes(path), num = site.whatsapp.replace(/\D/g, '')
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
      {!off && <div className={`mbar ${down && !ask ? 'on' : ''}`}><Link className="btn amber" to="/get-a-quote">{site.quote}</Link><Link className="btn line" to="/book">{site.freeBtn}</Link>{num && <a className="sq" href={`https://wa.me/${num}?text=${encodeURIComponent(site.waText)}`} target="_blank" rel="noreferrer" aria-label={site.waLabel}><Fa icon={faWhatsapp} /></a>}</div>}
      <AnimatePresence>{card && !ask && (
        <motion.aside className="nudge" aria-label={site.freeBtn} initial={{ opacity: 0, y: 40 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: 30 }} transition={{ duration: .6, ease: [.16, 1, .3, 1] }}>
          <button className="nx" aria-label={labels.close} onClick={() => setCard(false)}><Icon n="close" s={18} /></button><Icon n="call" s={30} />
          <b>{site.askTitle}</b><p>{site.askText}</p><Btn to="/book" kind="amber">{site.askBtn}</Btn>
        </motion.aside>)}</AnimatePresence>
      {ask && <div className="consent" role="region" aria-label="Analytics consent"><p>{site.consent} <Link to="/privacy-policy">{site.privacyLink}</Link></p><div><button className="btn line" onClick={() => reply('no')}>{site.decline}</button><button className="btn line" onClick={() => reply('yes')}>{site.accept}</button></div></div>}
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
    if (!m) { document.title = c.seo.notFound; h.querySelector('link[rel=canonical]')?.remove(); return meta('name', 'robots', 'noindex') }
    h.querySelector('meta[name=robots]')?.remove()
    const img = SITE + (/^\//.test(m.img || '') ? m.img : '/og.jpg')
    document.title = m.title; tag('link[rel=canonical]', 'link', { rel: 'canonical', href: SITE + m.path })
    meta('name', 'description', m.text); meta('property', 'og:title', m.title); meta('property', 'og:description', m.text); meta('property', 'og:url', SITE + m.path); meta('property', 'og:type', m.type || 'website'); meta('property', 'og:image', img)
    if (m.ld) h.append(Object.assign(document.createElement('script'), { type: 'application/ld+json', textContent: JSON.stringify(m.ld) }))
  }, [path, c])
  return null
}
