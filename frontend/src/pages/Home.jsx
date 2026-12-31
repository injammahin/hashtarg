import { useEffect, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import { motion, AnimatePresence, useScroll, useTransform, useInView, useReducedMotion } from 'framer-motion'
import Ribbons from '../components/Ribbons'
import Arc from '../components/Arc'
import Story from '../components/Story'
import Showcase from '../components/Showcase'
import Flow from '../components/Flow'
import Icon from '../components/Icon'
import { Rise, Reveal, Btn, Counter, Shot, Drift, Lightbox } from '../components/ui'
import { CTA, Faq } from '../components/Convert'
import { useContent, small, src } from '../content/content'
import Reviews from '../components/Reviews'
import Rich from '../components/Rich'

function Hero({ open }) {
  const { hero, services, site } = useContent(), [i, set] = useState(0), r = useRef(null)
  useEffect(() => {
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const t = setInterval(() => set(x => x + 1), 3200)
    return () => clearInterval(t)
  }, [services.length])
  const { scrollYProgress: p } = useScroll({ target: r, offset: ['start start', 'end start'] })
  const up = useTransform(p, [0, .7], [0, -120]), fade = useTransform(p, [.2, .65], [1, 0]), wall = useTransform(p, [0, 1], [0, 70])
  return (
    <section className="hero" ref={r}><Ribbons />
      <motion.div className="htext" style={{ y: up, opacity: fade }}>
        {hero.h1 && <Reveal now><h1 className="hkick">{hero.h1}</h1></Reveal>}
        <Rise as={hero.h1 ? 'p' : 'h1'} now className="hbig" text={hero.title} hot={hero.hot} />
        <Reveal now delay={.25}><p className="lead">{hero.before}{' '}
          <span className="swap"><AnimatePresence mode="wait" initial={false}><motion.b key={i} initial={{ y: 14, opacity: 0 }} animate={{ y: 0, opacity: 1 }} exit={{ y: -14, opacity: 0 }} transition={{ duration: .2 }}>{services[i % services.length].word}</motion.b></AnimatePresence></span>
          <br />{hero.after}</p></Reveal>
        <Reveal now delay={.35}>
          <div className="row"><Btn to="/book" kind="amber" icon="call">{site.book}</Btn><Btn to="/portfolio" kind="line">{hero.second}</Btn></div>
          <ul className="trust"><li><Icon n="star" s={17} /><b>{hero.rating}</b> {hero.t1}</li><li>{hero.t2}</li><li>{hero.t3}</li></ul>
        </Reveal>
      </motion.div>
      <motion.div style={{ y: wall }}><Arc open={open} /></motion.div>
    </section>
  )
}

// Texts can name the service they belong to by writing {service}.
export const say = (t, s) => t.replaceAll('{service}', s.label || s.cat)

// Cards pin and shrink back a little as the next one slides over them. The movement is native CSS, see .svc.
function Stack() {
  const { services, servicePage } = useContent()
  return <div className="stack">{services.filter(s => !s.own).map((s, k) => <Card key={s.path} s={s} k={k} more={say(servicePage.explore, s)} />)}</div>
}
function Card({ s, k, more }) {
  return (
    <article className="svc" style={{ '--k': k }}>
      <div><span className="tile big"><Icon n={s.icon} s={34} w={1.6} /></span><h3>{s.title}</h3><p>{s.text}</p>
        <ul className="ticks">{s.points.map(x => <li key={x}><Icon n="check" s={17} />{x}</li>)}</ul>
        <Link className="more" to={s.path}>{more} <Icon n="arrow" s={17} /></Link></div>
      <Link to={s.path} tabIndex={-1} aria-hidden="true" className="cover"><Drift img={s.cover} alt={`${s.title} by Hashtarg`} /></Link>
    </article>
  )
}

export const Stats = () => { const { stats } = useContent(); return <dl className="stats">{stats.map((s, k) => (
  <motion.div key={s.l} initial="a" whileInView="b" viewport={{ once: true, amount: .5 }} variants={{ a: { opacity: 0, y: 24 }, b: { opacity: 1, y: 0 } }} transition={{ duration: .8, delay: k * .09, ease: [.16, 1, .3, 1] }}><span className="si"><Icon n={s.icon} s={34} /></span><dd><Counter {...s} delay={k * .15} /></dd><dt>{s.l}</dt></motion.div>
))}</dl> }

// A service can have its own process, written as lines in the form "Title: description".
const OWN = ['search', 'image', 'build', 'deliver', 'ai']
export const Process = ({ list }) => { const { steps: all, pages } = useContent(), steps = list?.length ? list.map((x, k) => ({ t: x.slice(0, x.indexOf(':')).trim(), d: x.slice(x.indexOf(':') + 1).trim(), icon: OWN[k % OWN.length] })) : all; return (
  <><Rise text={pages.process} />
    <div className="stepwrap"><motion.i className="track" initial={{ scaleX: 0 }} whileInView={{ scaleX: 1 }} viewport={{ once: true }} transition={{ duration: 1.8, ease: [.6, 0, .2, 1] }} />
      <ol className={`steps n${steps.length}`}>{steps.map((s, k) => <li key={s.t}><Reveal delay={k * .2}><span className="tile big"><Icon n={s.icon} s={34} w={1.6} /></span><h3>{s.t}</h3><p>{s.d}</p></Reveal></li>)}</ol></div></>
) }

// The person behind the studio: a cut-out portrait standing in a warm panel, with the founding year behind it.
// The home page shows the introduction, the About page the full story.
const WAVES = Array.from({ length: 15 }, (_, i) => `M0 ${70 + i * 27}C${230 + i * 9} ${-40 + i * 34} ${470 - i * 7} ${250 + i * 15} ${760} ${110 + i * 22}S${1130 + i * 6} ${10 + i * 31} 1400 ${90 + i * 25}`).join('')
// Separate services, such as the web portals, each with a section of their own.
function Own() {
  const { services, home, site } = useContent()
  return services.filter(s => s.own).map(s => (
    <section key={s.path} className="wp"><div className="wrap">
      <div><Reveal><span className="wp-tag">{home.portalTag}</span></Reveal><Rise text={s.title} /><Reveal delay={.1}><p className="lead">{home.portalLine}</p><p>{s.text}</p>
        <ul className="ticks">{s.points.map(x => <li key={x}><Icon n="check" s={17} />{x}</li>)}</ul>
        <div className="row"><Btn to={s.path} kind="amber">{home.portalBtn}</Btn><Btn to={`/get-a-quote?service=${encodeURIComponent(s.cat)}`} kind="line">{site.quote}</Btn></div></Reveal></div>
      <Reveal delay={.15} className="wp-vis"><Link to={s.path} tabIndex={-1} aria-hidden="true"><Drift img={s.cover} alt={`${s.title} by Hashtarg`} /></Link>{home.portalAi && <AiNote />}</Reveal>
    </div></section>))
}
export const AiNote = () => { const { home } = useContent(); return <div className="wp-ai"><span className="tile"><Icon n="ai" s={26} /></span><div><b>{home.portalAi}</b><p>{home.portalAiText}</p></div></div> }

const NEED = ['sheet', 'call', 'slides', 'portal']
// A short film of finished work. It loads only when the visitor comes near it, plays muted while on screen and can be paused.
function Showreel() {
  const { home: h } = useContent(), box = useRef(null), v = useRef(null), calm = useReducedMotion()
  const near = useInView(box, { once: true, margin: '300px 0px' }), seen = useInView(box, { amount: .35 })
  const [paused, setPaused] = useState(false)
  useEffect(() => {
    const el = v.current
    if (!el || !near) return
    if (seen && !paused && !calm) el.play().catch(() => setPaused(true)); else el.pause()
  }, [near, seen, paused, calm])
  useEffect(() => { if (calm) setPaused(true) }, [calm])
  if (!h.videoSrc) return null
  return (
    <section className="wrap sec reel" ref={box}>
      <div className="reel-text">
        <Reveal>{h.videoTag && <span className="wp-tag">{h.videoTag}</span>}</Reveal>
        <Rise text={h.video} />
        <Reveal delay={.1}><p>{h.videoText}</p></Reveal>
        {h.videoPoints?.length > 0 && <Reveal delay={.15}><ul className="reel-pts">{h.videoPoints.map(x => <li key={x}><Icon n="check" s={18} />{x}</li>)}</ul></Reveal>}
        {h.videoBtn && h.videoLink && <Reveal delay={.2}><Btn to={h.videoLink} kind="line">{h.videoBtn}</Btn></Reveal>}
      </div>
      <Reveal delay={.1} className="reel-frame">
        <div className="reel-bar" aria-hidden="true"><i /><i /><i /><span /></div>
        <div className="reel-screen">
          <video ref={v} src={near ? h.videoSrc : undefined} poster={h.videoPoster || undefined} muted loop playsInline preload="none" controlsList="nodownload noplaybackrate" disablePictureInPicture width="1280" height="720" aria-label={h.video} />
          <button type="button" className="reel-btn" onClick={() => setPaused(p => !p)} aria-label={paused ? h.videoPlay : h.videoPause}>
            {paused ? <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M8 5v14l11-7z" /></svg> : <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M7 5h3.5v14H7zM13.5 5H17v14h-3.5z" /></svg>}
          </button>
          <button type="button" className="reel-btn full" onClick={() => { const el = v.current; setPaused(false); (el.requestFullscreen || el.webkitEnterFullscreen)?.call(el) }} aria-label={h.videoFull}>
            <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 9V4h5v2H6v3zm10-5h6v5h-2V6h-4zM4 15h2v3h3v2H4zm14 0h2v5h-5v-2h3z" /></svg>
          </button>
        </div>
      </Reveal>
    </section>
  )
}

function Help() {
  const { home } = useContent()
  return (
    <section className="wrap sec"><div className="head"><Rise text={home.help} /><Reveal delay={.1}><p>{home.helpText}</p></Reveal></div>
      <ul className="needs">{home.helpList.map((x, k) => <motion.li key={x} initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: '0px 0px -8% 0px' }} transition={{ duration: .8, delay: k * .08, ease: [.16, 1, .3, 1] }}><span className="tile big"><Icon n={NEED[k % NEED.length]} s={34} /></span><p>{x}</p></motion.li>)}</ul></section>
  )
}

export function Founder({ full }) {
  const { about } = useContent(), year = about.heading.match(/\b(?:19|20)\d\d\b/)?.[0]
  return (
    <section className="wrap sec"><div className={`founder ${full ? 'full' : ''}`}>
      <svg className="fwave" viewBox="0 0 1400 520" preserveAspectRatio="none" aria-hidden="true"><path d={WAVES} vectorEffect="non-scaling-stroke" /></svg>
      <div className="fpic">
        {year && <span className="fyear" aria-hidden="true">{year}</span>}
        <Reveal className="fman"><img src={src(about.owner)} width="800" height="800" alt={[about.ownerName, about.ownerRole].filter(Boolean).join(', ')} loading="lazy" decoding="async" /></Reveal>
      </div>
      <div className="ftext"><Rise text={about.heading} /><Reveal delay={.1}><Rich text={about.body} limit={full ? 0 : 2} />
        <div className="fsig">{!full && <Btn to="/about">{about.more}</Btn>}<span>{about.ownerName && <b>{about.ownerName}</b>}{about.ownerRole}</span></div></Reveal></div>
    </div></section>
  )
}

export default function Home() {
  const [lb, setLb] = useState(null), { home, work, seo } = useContent()
  // Projects with a before image are featured with a comparison; without any, the first six are shown.
  const ba = work.filter(w => w.before).slice(0, 7), featured = ba.length ? ba : work.slice(0, 6)
  return (
    <>
      <Hero open={setLb} />
      <section className="wrap proof"><Stats /></section>
      <section className="wrap sec">
        <div className="head"><Rise text={home.services} /><Reveal delay={.1}><p>{home.servicesText}</p></Reveal></div>
        <Stack />
      </section>
      <Own />
      <section className="data"><div className="wrap"><div className="head"><Rise text={home.compare} /><Reveal delay={.1}><p>{home.compareText}</p></Reveal></div></div>
        <Flow steps={home.flow} /></section>
      <Showreel />
      <Help />
      <section className="wrap sec">
        <div className="head"><Rise text={home.work} /><Reveal><Btn to="/portfolio" kind="line">{home.workBtn}</Btn></Reveal></div>
        <Reveal><Showcase list={featured} open={i => setLb(work.indexOf(featured[i]))} /></Reveal>
      </section>
      <Story fallback={<section className="wrap sec"><Process /></section>} />
      <Reviews />
      <Faq list={seo.faq} />
      <CTA />
      <Lightbox list={work} i={lb} set={setLb} compare={() => true} />
    </>
  )
}
