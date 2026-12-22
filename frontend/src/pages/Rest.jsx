import { useState } from 'react'
import { Link } from 'react-router-dom'
import Icon from '../components/Icon'
import { PageHero, Reveal, Btn, Drift, Rise } from '../components/ui'
import { CTA, Agree } from '../components/Convert'
import { Founder, Process, Stats, say } from './Home'
import { useContent } from '../content/content'
import { db } from '../booking/store'
import { origin } from '../lead'

const Tile = ({ n }) => <span className="tile big"><Icon n={n} s={34} w={1.6} /></span>

export function Services() {
  const { services, pages, servicePage, home } = useContent()
  return (
    <><PageHero title={pages.services} hot={pages.servicesHot} text={pages.servicesText} />
      {[services.filter(s => !s.own), services.filter(s => s.own)].map((l, g) => l.length > 0 && <section key={g} className="wrap sec tight">
        {g > 0 && <div className="head"><Rise text={l.length > 1 ? home.portalTag : l[0].title} /><Reveal delay={.1}><p>{home.portalLine}</p></Reveal></div>}
        <div className="quad">{l.map((s, k) => (
          <Reveal key={s.path} delay={k % 2 * .1} className={k === 0 && l.length % 2 ? 'span2' : undefined}><Link to={s.path} className="card">
            <Drift img={s.cover} /><Tile n={s.icon} />
            <h2>{s.title}</h2><p>{s.text}</p><span className="more">{say(servicePage.explore, s)} <Icon n="arrow" s={17} /></span></Link></Reveal>
        ))}</div></section>)}
      <section className="wrap sec"><Process /></section><CTA /></>
  )
}

export { default as Service } from './Service'
export { default as Portfolio } from './Portfolio'

export function About() {
  const { about } = useContent()
  return (
    <><PageHero title={about.title} hot={about.hot} text={about.text} />
      <Founder full />
      <section className="tint"><div className="wrap sec"><Stats /></div></section>
      <section className="wrap sec tight"><Process /></section><CTA /></>
  )
}

export function Contact() {
  const { services, pages, site } = useContent()
  const q = new URLSearchParams(location.search).get('service')
  const [sel, setSel] = useState(q ? [q] : []), [sent, setSent] = useState(''), [busy, setBusy] = useState(false)
  const tog = c => setSel(s => s.includes(c) ? s.filter(x => x !== c) : [...s, c])
  const send = async e => {
    e.preventDefault(); const form = e.target
    const d = new FormData(form)
    setBusy(true)
    try { await db.createQuote({ name: d.get('name'), email: d.get('email'), company: d.get('company'), details: d.get('msg'), kind: 'enquiry', services: sel.length ? sel : ['To be confirmed'], ...origin() }); form.reset(); setSel([]); setSent(`Thank you, ${d.get('name')}. We have your enquiry and will reply by email.`) }
    catch (x) { setSent(x.status === 422 || x.status === 429 ? x.message : `Your enquiry could not be sent. Please try again, or write to ${site.email}.`) }
    setBusy(false)
  }
  return (
    <><PageHero title={pages.contact} hot={pages.contactHot} text={pages.contactText} />
      <section className="wrap sec tight split form">
        <form onSubmit={send}>
          <fieldset><legend>Services required</legend><div className="pick">{services.map(s => <button type="button" key={s.cat} aria-pressed={sel.includes(s.cat)} onClick={() => tog(s.cat)}><Icon n={s.icon} s={28} />{s.cat}</button>)}</div></fieldset>
          <div className="two"><label>Full name<input name="name" required autoComplete="name" /></label><label>Business email<input name="email" type="email" required autoComplete="email" /></label></div>
          <label>Company (optional)<input name="company" autoComplete="organization" /></label>
          <label>Project details<textarea name="msg" required rows="6" placeholder="Scope, number of slides or type of data, and deadline" /></label>
          <Btn kind="amber" type="submit" disabled={busy}>Send enquiry</Btn>
          <p className={sent ? 'sent' : 'muted'} role="status">{sent}</p><Agree />
        </form>
        <aside>
          <p>Other ways to reach us</p>
          <Link to="/get-a-quote"><Tile n="doc" /><span><b>{site.quote}</b>Scope, timeline and price</span><Icon n="arrow" /></Link>
          <Link to="/book"><Tile n="call" /><span><b>{site.book}</b>30 minutes, free of charge</span><Icon n="arrow" /></Link>
          <a href={`mailto:${site.email}`}><Tile n="mail" /><span><b>Email</b>{site.email}</span><Icon n="arrow" /></a>
        </aside>
      </section></>
  )
}
