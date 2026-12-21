import { useEffect, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import { motion, AnimatePresence, useScroll, useTransform } from 'framer-motion'
import Ribbons from '../components/Ribbons'
import Arc from '../components/Arc'
import Story from '../components/Story'
import Strips from '../components/Strips'
import Flow from '../components/Flow'
import Icon from '../components/Icon'
import { Rise, Reveal, Btn, Counter, Shot, Drift, Lightbox } from '../components/ui'
import { CTA, Faq } from '../components/Convert'
import { useContent, small, src } from '../content/content'
import Reviews from '../components/Reviews'

function Hero({ open }) {
  const { hero, services, site } = useContent(), [i, set] = useState(0), r = useRef(null)
  useEffect(() => {
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const t = setInterval(() => set(x => (x + 1) % services.length), 3200)
    return () => clearInterval(t)
  }, [services.length])
  const { scrollYProgress: p } = useScroll({ target: r, offset: ['start start', 'end start'] })
  const up = useTransform(p, [0, .7], [0, -120]), fade = useTransform(p, [.2, .65], [1, 0]), wall = useTransform(p, [0, 1], [0, 70])
  return (
    <section className="hero" ref={r}><Ribbons />
      <motion.div className="htext" style={{ y: up, opacity: fade }}>
        <Rise as="h1" text={hero.title} hot={hero.hot} />
        <Reveal delay={.25}><p className="lead">{hero.before}{' '}
          <span className="swap"><AnimatePresence mode="wait" initial={false}><motion.b key={i} initial={{ y: 14, opacity: 0 }} animate={{ y: 0, opacity: 1 }} exit={{ y: -14, opacity: 0 }} transition={{ duration: .2 }}>{services[i].word}</motion.b></AnimatePresence></span>
          <br />{hero.after}</p></Reveal>
        <Reveal delay={.35}>
          <div className="row"><Btn to="/book" kind="amber" icon="call">{site.book}</Btn><Btn to="/portfolio" kind="line">{hero.second}</Btn></div>
          <ul className="trust"><li><Icon n="star" s={17} /><b>{hero.rating}</b> {hero.t1}</li><li>{hero.t2}</li><li>{hero.t3}</li></ul>
        </Reveal>
      </motion.div>
      <motion.div style={{ y: wall }}><Arc open={open} /></motion.div>
    </section>
  )
}

// Cards pin and shrink back a little as the next one slides over them. The movement is native CSS, see .svc.
function Stack() {
  const { services } = useContent()
  return <div className="stack">{services.map((s, k) => <Card key={s.path} s={s} k={k} />)}</div>
}
function Card({ s, k }) {
  return (
    <article className="svc" style={{ '--k': k }}>
      <div><span className="tile big"><Icon n={s.icon} s={34} w={1.6} /></span><h3>{s.title}</h3><p>{s.text}</p>
        <ul className="ticks">{s.points.map(x => <li key={x}><Icon n="check" s={17} />{x}</li>)}</ul>
        <Link className="more" to={s.path}>Explore {s.cat} <Icon n="arrow" s={17} /></Link></div>
      <Link to={s.path} tabIndex={-1} aria-hidden="true" className="cover"><Drift img={s.cover} /></Link>
    </article>
  )
}

function Wall({ open }) {
  const { work } = useContent()
  return (
    <div className="wall" aria-hidden="true"><div>
      {[work.slice(0, Math.ceil(work.length / 2)), work.slice(Math.floor(work.length / 2))].map((l, k) => (
        <div className="lane" key={k}>{l.map(w => <img key={w.img + w.t} src={small(w.img)} width="720" height="576" alt="" decoding="async" loading="lazy" onClick={() => open(work.indexOf(w))} />)}</div>
      ))}
    </div></div>
  )
}

const STAT = ['delivered', 'satisfied', 'experience', 'rating']
export const Stats = () => { const { stats } = useContent(); return <dl className="stats">{stats.map((s, k) => (
  <motion.div key={s.l} initial="a" whileInView="b" viewport={{ once: true, amount: .5 }} variants={{ a: { opacity: 0, y: 24 }, b: { opacity: 1, y: 0 } }} transition={{ duration: .8, delay: k * .09, ease: [.16, 1, .3, 1] }}><span className="si"><Icon n={STAT[k] || 'check'} s={34} /></span><dd><Counter {...s} delay={k * .15} /></dd><dt>{s.l}</dt></motion.div>
))}</dl> }

export const Process = () => { const { steps, pages } = useContent(); return (
  <><Rise text={pages.process} />
    <div className="stepwrap"><motion.i className="track" initial={{ scaleX: 0 }} whileInView={{ scaleX: 1 }} viewport={{ once: true }} transition={{ duration: 1.8, ease: [.6, 0, .2, 1] }} />
      <ol className="steps">{steps.map((s, k) => <li key={s.t}><Reveal delay={k * .2}><span className="tile big"><Icon n={s.icon} s={34} w={1.6} /></span><h3>{s.t}</h3><p>{s.d}</p></Reveal></li>)}</ol></div></>
) }

// The person behind the studio: a cut-out portrait standing in a warm panel, with the founding year behind it.
// The home page shows the introduction, the About page the full story.
const WAVES = Array.from({ length: 15 }, (_, i) => `M0 ${70 + i * 27}C${230 + i * 9} ${-40 + i * 34} ${470 - i * 7} ${250 + i * 15} ${760} ${110 + i * 22}S${1130 + i * 6} ${10 + i * 31} 1400 ${90 + i * 25}`).join('')
export function Founder({ full }) {
  const { about } = useContent(), text = about.body.split(/\n\s*\n/), year = about.heading.match(/\b(?:19|20)\d\d\b/)?.[0]
  return (
    <section className="wrap sec"><div className={`founder ${full ? 'full' : ''}`}>
      <svg className="fwave" viewBox="0 0 1400 520" preserveAspectRatio="none" aria-hidden="true"><path d={WAVES} vectorEffect="non-scaling-stroke" /></svg>
      <div className="fpic">
        {year && <span className="fyear" aria-hidden="true">{year}</span>}
        <Reveal className="fman"><img src={src(about.owner)} width="800" height="800" alt={[about.ownerName, about.ownerRole].filter(Boolean).join(', ')} loading="lazy" decoding="async" /></Reveal>
      </div>
      <div className="ftext"><Rise text={about.heading} /><Reveal delay={.1}>{(full ? text : text.slice(0, 2)).map((p, i) => <p key={i}>{p}</p>)}
        <div className="fsig">{!full && <Btn to="/about">{about.more}</Btn>}<span>{about.ownerName && <b>{about.ownerName}</b>}{about.ownerRole}</span></div></Reveal></div>
    </div></section>
  )
}

export default function Home() {
  const [lb, setLb] = useState(null), { home, work, seo } = useContent()
  return (
    <>
      <Hero open={setLb} />
      <section className="wrap sec">
        <div className="head"><Rise text={home.services} /><Reveal delay={.1}><p>{home.servicesText}</p></Reveal></div>
        <Stack />
      </section>
      <section className="data"><div className="wrap"><div className="head"><Rise text={home.compare} /><Reveal delay={.1}><p>{home.compareText}</p></Reveal></div></div>
        <Flow steps={home.flow} /></section>
      <section className="wrap sec">
        <div className="head"><Rise text={home.work} /><Reveal><Btn to="/portfolio" kind="line">View all {work.length} projects</Btn></Reveal></div>
        <Reveal><Strips list={work.slice(0, 6)} open={setLb} /></Reveal>
      </section>
      <Wall open={setLb} />
      <Story fallback={<section className="wrap sec"><Process /></section>} />
      <Founder />
      <Reviews><Stats /></Reviews>
      <Faq list={seo.faq} />
      <CTA />
      <Lightbox list={work} i={lb} set={setLb} />
    </>
  )
}
