import { useEffect, useRef, useState } from 'react'
import { AnimatePresence, motion, useInView, useReducedMotion } from 'framer-motion'
import Icon from '../components/Icon'
import Ribbons from '../components/Ribbons'
import { Drift, Lightbox, Reveal, Rise } from '../components/ui'
import { CTA } from '../components/Convert'
import { useContent, src, small } from '../content/content'
import './portfolio.css'

const ease = [.16, 1, .3, 1]

// Where a card sits in the deck, by its distance from the front. The last place is the card that has just left.
const PLACE = [
  { x: '0%', y: '0%', scale: 1, rotate: 0, opacity: 1 },
  { x: '9%', y: '-9%', scale: .92, rotate: 1.5, opacity: 1 },
  { x: '17%', y: '-17%', scale: .84, rotate: 3, opacity: 1 },
  { x: '24%', y: '-24%', scale: .76, rotate: 4.5, opacity: 0 },
  { x: '-26%', y: '6%', scale: .96, rotate: -7, opacity: 0 },
]

// Five projects as a deck of cards. The front card moves on every 3 seconds and stops while it is pointed at.
function Deck({ list, open }) {
  const [cur, set] = useState(0), [hold, setHold] = useState(false), ref = useRef(null), seen = useInView(ref, { amount: .3 }), calm = useReducedMotion(), n = list.length, w = list[cur % n]
  useEffect(() => {
    if (!seen || hold || calm || n < 2) return
    const t = setTimeout(() => set((cur + 1) % n), 3000)
    return () => clearTimeout(t)
  }, [cur, seen, hold, calm, n])
  if (!w) return null
  return (
    <div className="pdeck" ref={ref} onPointerEnter={e => e.pointerType === 'mouse' && setHold(true)} onPointerLeave={() => setHold(false)} onFocus={e => e.target.matches(':focus-visible') && setHold(true)} onBlur={() => setHold(false)}>
      <button type="button" className="pcards" onClick={() => open(w)} aria-label={`Open ${w.t}, ${w.d}`}>
        {list.map((x, i) => { const p = (i - cur + n) % n, at = p === n - 1 && n > 3 ? 4 : Math.min(p, 3); return (
          <motion.span key={x.img} initial={false} animate={PLACE[at]} transition={{ duration: .95, ease }} style={{ zIndex: at === 4 ? 9 : 8 - p }}>
            <img src={src(x.img)} srcSet={small(x.img) !== src(x.img) ? `${small(x.img)} 720w, ${src(x.img)} 1300w` : undefined} sizes="(max-width: 960px) 80vw, 560px" width="1300" height="1040" alt={`${x.t}, ${x.c} project`} decoding="async" />
          </motion.span>) })}
      </button>
      <div className="pnow">
        <AnimatePresence mode="wait" initial={false}><motion.p key={w.img} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -8 }} transition={{ duration: .28 }}><b>{w.t}</b><span>{w.d}, {w.c}</span></motion.p></AnimatePresence>
        <div className="pdots">{list.map((x, i) => <button type="button" key={x.img} aria-label={`Show ${x.t}`} aria-current={i === cur} onClick={() => set(i)}><i className={hold || calm ? 'still' : ''} /></button>)}</div>
      </div>
    </div>
  )
}

const card = { a: {}, b: {} }
const veil = { a: { clipPath: 'inset(0 0 100% 0)' }, b: { clipPath: 'inset(0 0 0% 0)', transition: { duration: 1.1, ease } } }
const sheet = { a: { scaleY: 1 }, b: { scaleY: 0, transition: { duration: 1, delay: .28, ease } } }
const words = { a: { opacity: 0, y: 16 }, b: { opacity: 1, y: 0, transition: { duration: .7, delay: .5, ease } } }

// Staggered gallery: every picture is unveiled as it enters the screen. Also used on the service pages.
export const Gallery = ({ list, open }) => (
    <div className="wrap pmos">{list.map((w, k) => (
      <motion.article key={w.img.slice(-60) + w.t} className={`pi p${k % 10}`} variants={card} initial="a" whileInView="b" viewport={{ once: true, margin: '0px 0px -10% 0px' }}>
        <button type="button" onClick={() => open(k)} aria-label={`Open ${w.t}, ${w.d}`}>
          <span className="pframe"><motion.span className="pveil" variants={veil}><Drift img={w.img} alt={`${w.t}, ${w.d}, made in ${w.c}`} eager={k < 2} /><motion.i variants={sheet} /></motion.span><span className="pgo"><Icon n="plus" s={20} /></span></span>
          <motion.span className="ptext" variants={words}><span><b>{w.t}</b><small>{w.d}</small></span><em>{w.c}</em></motion.span>
        </button>
      </motion.article>
    ))}</div>
)

export default function Portfolio() {
  const { services, work, pages, labels } = useContent(), box = useRef(null)
  const [f, setF] = useState(() => { const c = new URLSearchParams(location.search).get('c'); return work.some(w => w.c === c) ? c : 'All' }), [lb, setLb] = useState(null), list = f === 'All' ? work : work.filter(w => w.c === f)
  const tabs = [['All', 'dash', work.length, labels.all], ...services.map(s => [s.cat, s.icon, work.filter(w => w.c === s.cat).length, s.cat])].filter(t => t[2])
  // One project from every service, then the next one, so the deck shows the full range.
  const lead = services.map(s => work.find(w => w.c === s.cat)).filter(Boolean), deck = [...lead, ...work.filter(w => !lead.includes(w))].slice(0, 5)
  const pick = c => {
    setF(c); setLb(null)
    if (box.current.getBoundingClientRect().top < 60) window.__lenis ? window.__lenis.scrollTo(box.current, { offset: -76, immediate: true }) : box.current.scrollIntoView()
  }
  return (
    <>
      <section className="pfhead"><Ribbons /><div className="wrap">
        <div><Rise as="h1" text={pages.portfolio} hot={pages.portfolioHot} /><Reveal now delay={.2}><p className="lead">{pages.portfolioText}</p></Reveal></div>
        <motion.div initial={{ opacity: 0, y: 50 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 1.1, delay: .15, ease }}><Deck list={deck} open={w => { setF('All'); setLb(work.indexOf(w)) }} /></motion.div>
      </div></section>

      <section ref={box} className="pwork">
        <div className="ptabs"><div className="wrap" role="group" aria-label={labels.filter}>{tabs.map(([c, i, n, name]) => (
          <button type="button" key={c} aria-pressed={f === c} onClick={() => pick(c)}><Icon n={i} s={24} /><span>{name}</span><small>{n}</small>{f === c && <motion.i layoutId="ptab" transition={{ duration: .5, ease }} />}</button>
        ))}</div></div>
        <Gallery key={f} list={list} open={setLb} />
      </section>
      <CTA /><Lightbox list={list} i={lb} set={setLb} compare={() => true} />
    </>
  )
}
