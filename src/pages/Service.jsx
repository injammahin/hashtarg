import { useEffect, useRef, useState } from 'react'
import { Link, NavLink } from 'react-router-dom'
import { AnimatePresence, motion, useInView } from 'framer-motion'
import Icon from '../components/Icon'
import Ribbons from '../components/Ribbons'
import { Btn, Lightbox, Reveal, Rise } from '../components/ui'
import { CTA, Faq } from '../components/Convert'
import { useContent, src, small } from '../content/content'
import { slugOf } from '../content/md'
import { Process } from './Home'
import { Gallery } from './Portfolio'
import './service.css'

const ease = [.16, 1, .3, 1]
const Img = ({ img, alt = '', sizes = '(max-width: 960px) 90vw, 620px', ...p }) => <img src={src(img)} srcSet={small(img) !== src(img) ? `${small(img)} 720w, ${src(img)} 1300w` : undefined} sizes={sizes} width="1300" height="1040" alt={alt} decoding="async" {...p} />

// Picture uncovered by an amber sheet when the page opens.
const Unveil = ({ img, alt, delay, className }) => (
  <motion.span className={`sv-pic ${className}`} initial={{ clipPath: 'inset(100% 0 0 0)' }} animate={{ clipPath: 'inset(0% 0 0 0)' }} transition={{ duration: 1.2, delay, ease }}>
    <Img img={img} alt={alt} /><motion.i initial={{ scaleY: 1 }} animate={{ scaleY: 0 }} transition={{ duration: 1.1, delay: delay + .3, ease }} />
  </motion.span>
)

// One line of "What is included". The line in the middle of the screen decides which project is shown beside the list.
function Point({ text, on, show }) {
  const r = useRef(null), seen = useInView(r, { margin: '-46% 0px -46% 0px' })
  useEffect(() => { if (seen) show() }, [seen]) // eslint-disable-line
  return <li ref={r} className={on ? 'on' : ''}><span className="sv-ck"><Icon n="check" s={20} /></span><p>{text}</p></li>
}

function Included({ s, list }) {
  const [on, set] = useState(0), pics = list.length ? s.points.map((_, k) => list[(list.length - 1 - k % list.length)]) : []
  const w = pics[on]
  return (
    <section className="wrap sv-inc">
      <div className="sv-side"><div>
        <Rise text="What is included" />
        <div className="sv-stage" aria-hidden="true"><AnimatePresence initial={false}>{w && <motion.div key={w.img} initial={{ clipPath: 'inset(100% 0 0 0)' }} animate={{ clipPath: 'inset(0% 0 0 0)' }} exit={{ opacity: .99 }} transition={{ duration: .9, ease }}><Img img={w.img} loading="lazy" /></motion.div>}</AnimatePresence></div>
      </div></div>
      <ul>{s.points.map((p, k) => <Point key={p} text={p} on={on === k} show={() => set(k)} />)}</ul>
    </section>
  )
}

function Page({ s }) {
  const { services, work, site, posts } = useContent(), [lb, setLb] = useState(null)
  const list = work.filter(w => w.c === s.cat), second = list.find(w => w.img !== s.cover), next = services[(services.indexOf(s) + 1) % services.length], q = encodeURIComponent(s.cat)
  const reads = [...posts.filter(x => x.svc === s.cat), ...posts.filter(x => x.svc !== s.cat)].slice(0, 3)
  return (
    <>
      <section className="sv-head"><Ribbons /><div className="wrap">
        <div>
          <motion.span className="tile big" initial={{ opacity: 0, scale: .8 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: .8, ease }}><Icon n={s.icon} s={34} /></motion.span>
          <Rise as="h1" text={s.title} hot={s.title.includes(s.cat) ? s.cat : s.title.split(' ').pop()} />
          <Reveal delay={.2}><p className="lead">{s.text}</p><div className="row"><Btn to={`/book?service=${q}`} kind="amber" icon="call">{site.book}</Btn><Btn to={`/get-a-quote?service=${q}`} kind="line">{site.quote}</Btn></div></Reveal>
        </div>
        <div className="sv-art"><Unveil img={s.cover} alt={`${s.cat} project by Hashtarg`} delay={.1} className="a" />{second && <Unveil img={second.img} alt="" delay={.4} className="b" />}<i className="sv-c" /></div>
      </div></section>

      <nav className="sv-tabs" aria-label="Services"><div className="wrap">{services.map(o => <NavLink key={o.path} to={o.path}><Icon n={o.icon} s={24} /><span>{o.cat}</span></NavLink>)}</div></nav>

      <Included s={s} list={list} />

      <section className="sv-apps"><div className="wrap">
        <div className="head"><Rise text="Typical applications" /><Reveal delay={.1}><p>Select an application to request a quotation.</p></Reveal></div>
        <ul>{s.fit.map((f, k) => <motion.li key={f} initial={{ opacity: 0, y: 50 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: '0px 0px -8% 0px' }} transition={{ duration: .9, delay: k * .09, ease }}><Link to={`/get-a-quote?service=${q}`}><Icon n="arrow" s={24} /><span>{f}</span></Link></motion.li>)}</ul>
      </div></section>

      {list.length > 0 && <section className="sv-work"><div className="wrap head"><Rise text={`${s.cat} projects`} /><Reveal delay={.1}><Btn to="/portfolio" kind="line">View all projects</Btn></Reveal></div><Gallery list={list} open={setLb} /></section>}
      <section className="wrap sec"><Process /></section>
      <Faq list={s.faq} />
      {reads.length > 0 && <section className="wrap sec tight"><div className="head"><Rise text="Related articles" /><Reveal delay={.1}><Btn to="/blog" kind="line">All articles</Btn></Reveal></div>
        <div className="rel">{reads.map(x => <Link key={slugOf(x)} to={`/blog/${slugOf(x)}`}>{x.img && <span><img src={small(x.img)} width="700" height="467" alt={x.alt || ''} loading="lazy" decoding="async" /></span>}<b>{x.t}</b><p>{x.s}</p></Link>)}</div></section>}

      <section className="wrap"><Link className="sv-next" to={next.path}><span className="sv-nimg"><Img img={next.cover} loading="lazy" sizes="(max-width: 760px) 90vw, 560px" /></span><span className="sv-ntx"><small>Next service</small><b>{next.title}</b><span className="more">Explore {next.cat} <Icon n="arrow" s={18} /></span></span></Link></section>
      <CTA service={s.cat} /><Lightbox list={list} i={lb} set={setLb} />
    </>
  )
}

export default function Service({ path }) {
  const s = useContent().services.find(x => x.path === path)
  return <Page key={path} s={s} />
}
