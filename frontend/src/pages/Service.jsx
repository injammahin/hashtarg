import { Link, NavLink } from 'react-router-dom'
import { motion } from 'framer-motion'
import Icon from '../components/Icon'
import Ribbons from '../components/Ribbons'
import { Btn, Reveal, Rise } from '../components/ui'
import { CTA, Faq } from '../components/Convert'
import { useContent } from '../content/content'
import { slugOf } from '../content/md'
import { Process, say, AiNote } from './Home'
import './service.css'

const ease = [.16, 1, .3, 1]
const Card = ({ k = 0, className = '', children }) => <motion.div className={`sv-box ${className}`} initial={{ opacity: 0, y: 28 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: '0px 0px -8% 0px' }} transition={{ duration: .7, delay: k * .07, ease }}>{children}</motion.div>

// A service page in short cards: what it is, what is included, where it is used, how we work, questions.
function Page({ s }) {
  const { services: all, work, site, posts, servicePage: t } = useContent()
  const services = all.filter(o => !!o.own === !!s.own) // a page links only to services of the same kind
  const n = work.filter(w => w.c === s.cat).length, next = services[(services.indexOf(s) + 1) % services.length], q = encodeURIComponent(s.cat)
  const reads = [...posts.filter(x => x.svc === s.cat), ...(s.own ? [] : posts.filter(x => x.svc !== s.cat && !all.find(o => o.cat === x.svc)?.own))].slice(0, 3)
  return (
    <>
      <section className="sv-top"><Ribbons /><div className="wrap">
        <div>
          <nav className="sv-crumb" aria-label="Breadcrumb"><Link to="/services">Services</Link><span aria-hidden="true">/</span>{s.cat}</nav>
          <Rise as="h1" text={s.title} hot={s.title.includes(s.cat) ? s.cat : s.title.split(' ').pop()} />
          <Reveal delay={.15}><p className="lead">{s.text}</p><div className="row"><Btn to={`/get-a-quote?service=${q}`} kind="amber">{site.quote}</Btn><Btn to={`/book?service=${q}`} kind="line" icon="call">{site.book}</Btn></div></Reveal>
        </div>
        <Card k={2} className="sv-inc"><span className="tile big"><Icon n={s.icon} s={34} /></span><h2>{t.included}</h2>
          <ul className="ticks">{s.points.map(x => <li key={x}><Icon n="check" s={17} />{x}</li>)}</ul></Card>
      </div></section>

      {services.length > 1 && <nav className="sv-tabs wrap" aria-label="Services">{services.map(o => <NavLink key={o.path} to={o.path}><Icon n={o.icon} s={20} />{o.cat}</NavLink>)}</nav>}

      <section className="wrap sec tight">
        <div className="head"><Rise text={t.apps} /><Reveal delay={.1}><p>{t.appsText}</p></Reveal></div>
        <div className="sv-apps">{s.fit.map((f, k) => <Card key={f} k={k}><Link to={`/get-a-quote?service=${q}`}><small>{String(k + 1).padStart(2, '0')}</small><b>{f}</b><Icon n="arrow" s={20} /></Link></Card>)}</div>
      </section>

      {s.own && <section className="wrap sv-ai"><AiNote /></section>}
      <section className="wrap sec tight"><Process list={s.steps} /></section>
      <Faq list={s.faq} />

      {reads.length > 0 && <section className="wrap sec tight"><div className="head"><Rise text={t.related} /><Reveal delay={.1}><Btn to="/blog" kind="line">{t.relatedBtn}</Btn></Reveal></div>
        <div className="sv-reads">{reads.map((x, k) => <Card key={slugOf(x)} k={k}><Link to={`/blog/${slugOf(x)}`}><small>{x.c}</small><b>{x.t}</b><p>{x.s}</p></Link></Card>)}</div></section>}

      {(n > 0 || next !== s) && <section className="wrap sv-end">
        {n > 0 && <Card><Link to={`/portfolio?c=${q}`}><small>{n} {n === 1 ? 'project' : 'projects'}</small><b>{say(t.work, s)}</b><span className="more">{t.workBtn} <Icon n="arrow" s={17} /></span></Link></Card>}
        {next !== s && <Card k={1}><Link to={next.path}><small>{t.next}</small><b>{next.title}</b><span className="more">{say(t.explore, next)} <Icon n="arrow" s={17} /></span></Link></Card>}
      </section>}
      <CTA service={s.cat} />
    </>
  )
}

export default function Service({ path }) {
  const s = useContent().services.find(x => x.path === path)
  return s ? <Page key={path} s={s} /> : null
}
