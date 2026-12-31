import { useCallback, useEffect, useRef, useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import Icon from './Icon'
import { Rise, Reveal, Counter } from './ui'
import { useContent, src } from '../content/content'

const Stars = ({ n = 5, s = 18 }) => <span className="stars" role="img" aria-label={`${n} out of 5 stars`}>{Array.from({ length: n }, (_, i) => <Icon key={i} n="star" s={s} />)}</span>
// Client photo from the admin panel, or the same generic portrait for every client.
const face = r => src(r.img) || '/avatars/1.svg'
const Who = ({ r, children }) => <div className="who"><img className="face" src={face(r)} width="48" height="48" alt={r.a} /><span><b>{r.a}</b>{r.l}</span>{children}</div>
const fillTo = (l, n) => l.length ? Array.from({ length: Math.max(n, l.length) }, (_, i) => l[i % l.length]) : []

// The whole review, opened from "See more" when a phone shows only its first five lines.
function Full({ r, close }) {
  const d = useRef(null), { labels: t } = useContent(), shut = () => d.current?.close()
  useEffect(() => { d.current.showModal(); window.__lenis?.stop(); return () => window.__lenis?.start() }, [])
  return (
    <dialog ref={d} className="rfull" data-lenis-prevent aria-label={r.a} onClose={close} onClick={e => e.target === d.current && shut()}>
      <div><button className="sq" onClick={shut} aria-label={t.close}><Icon n="close" /></button><Stars n={+r.r || 5} s={20} /><p>“{r.q}”</p><Who r={r} /></div>
    </dialog>
  )
}

export default function Reviews({ children }) {
  const { reviews, home } = useContent(), [i, set] = useState(0), [more, setMore] = useState(false), [full, setFull] = useState(null), txt = useRef(null)
  // "See more" appears when the current review is cut at five lines (phones only).
  const measure = useCallback(() => { const el = txt.current; setMore(!!el && el.scrollHeight > el.clientHeight + 2) }, [])
  const fit = useCallback(el => { txt.current = el; if (el) measure() }, [measure])
  useEffect(() => { addEventListener('resize', measure); document.fonts?.ready.then(measure); return () => removeEventListener('resize', measure) }, [measure])
  const k = reviews.length ? i % reviews.length : 0, r = reviews[k]
  // With only a few reviews, the moving rows quote their individual sentences. From six reviews up, they show each review.
  const cards = reviews.length >= 6 ? reviews : reviews.flatMap(x => (x.q.match(/[^.!]+[.!]+/g) || [x.q]).map(q => ({ ...x, q: q.trim() })).filter(c => c.q.length > 28))
  const rows = [cards]
  // At most five dots, moving along with the current review, so a long list still fits on a phone.
  const from = Math.max(0, Math.min(k - 2, reviews.length - 5)), dots = reviews.slice(from, from + 5).map((_, n) => from + n)
  // The longest review reserves the height, so the page does not move when the review changes.
  const longest = reviews.reduce((m, x) => x.q.length > m.length ? x.q : m, '')
  return (
    <section className="tint voices"><div className="wrap sec">
      <div className="head"><Rise text={home.reviews} /></div>
      {r && <><Reveal><div className={`rev${full ? ' hold' : ''}`}>
        <div className="left"><div className="num">{+home.score ? <Counter n={+home.score} s="" /> : home.score}</div><Stars s={26} /><p>{home.scoreText}</p>
          <ul className="ctry" aria-label="Client locations">{[...new Set(reviews.map(x => x.l))].filter(Boolean).slice(0, 8).map(l => <li key={l}>{l}</li>)}</ul></div>
        <div className="right">
          <svg className="qm" viewBox="0 0 48 36" aria-hidden="true"><path d="M0 36V20C0 8 7 1 19 0v8c-6 1-9 4-9 9h9v19zM27 36V20C27 8 34 1 46 0v8c-6 1-9 4-9 9h9v19z" /></svg>
          <div className="txt"><p className="room" aria-hidden="true">“{longest}”</p><AnimatePresence mode="wait"><motion.p ref={fit} key={k} initial={{ opacity: 0, y: 18 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -12 }} transition={{ duration: .4, ease: [.16, 1, .3, 1] }}>“{r.q}”</motion.p></AnimatePresence></div>
          <button type="button" className="rmore" style={more ? undefined : { visibility: 'hidden' }} onClick={() => setFull(r)}>{home.reviewMore}</button>
          <Who r={r}>{reviews.length > 1 && <span className="dots">{dots.map(n => <button key={n} aria-label={`Show review ${n + 1}`} aria-current={n === k ? 'true' : undefined} onClick={() => set(n)}><i onAnimationEnd={() => set(n + 1)} /></button>)}</span>}</Who>
        </div></div></Reveal>
        <div className="lanes" aria-hidden="true">{rows.map((l, n) => { const row = fillTo(l, 6); return <div key={n} style={{ animationDuration: `${row.length * 10}s` }}>{[...row, ...row].map((x, m) => <article className="rc" key={m}><Stars n={+x.r || 5} s={17} /><p>“{x.q}”</p><Who r={x} /></article>)}</div> })}</div></>}
      {full && <Full r={full} close={() => setFull(null)} />}
      {children}
    </div></section>
  )
}
