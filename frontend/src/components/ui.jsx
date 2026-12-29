import { useEffect, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import { motion, useInView, animate } from 'framer-motion'
import Icon from './Icon'
import Ribbons from './Ribbons'
import { useContent, src, small } from '../content/content'

const ease = [.16, 1, .3, 1]

// First paint shows the opening screen at once; entrance motion starts only after the site has loaded.
export const boot = { on: true }
export const Reveal = ({ children, delay = 0, className, now }) => (
  <motion.div className={className} initial={now && boot.on ? false : { opacity: 0, y: 32 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: '0px 0px -8% 0px' }} transition={{ duration: .9, delay, ease }}>{children}</motion.div>
)

// Headline that rises word by word. `hot` marks the words that take the amber gradient.
export function Rise({ as = 'h2', text, hot = '', className, now }) {
  const T = motion[as], h = hot.split(' ')
  return (
    <T key={text} className={className} initial={(now || as === 'h1') && boot.on ? false : 'a'} whileInView="b" viewport={{ once: true }} transition={{ staggerChildren: .06 }} aria-label={text}>
      {text.split(' ').map((w, i) => (
        <span key={i} aria-hidden="true"><span className="mask"><motion.span className={h.includes(w) ? 'hot' : ''} variants={{ a: { y: '115%' }, b: { y: 0 } }} transition={{ duration: 1, ease }}>{w}</motion.span></span>{' '}{w.endsWith('.') && <i className="sb" />}</span>
      ))}
    </T>
  )
}

// Image that drifts inside its frame as the page scrolls (native CSS scroll animation, see .px).
export const Drift = ({ img, alt = '', eager }) => <span className="pic"><span className="px"><img src={src(img)} srcSet={small(img) !== src(img) ? `${small(img)} 720w, ${src(img)} 1300w` : undefined} sizes="(max-width: 760px) 92vw, 640px" width="1300" height="1040" alt={alt} decoding="async" loading={eager ? 'eager' : 'lazy'} /></span></span>

export function Btn({ to, href, kind = 'ink', icon = 'arrow', children, ...p }) {
  const c = <><span className="roll"><span>{children}</span><span aria-hidden="true">{children}</span></span>{icon && <Icon n={icon} s={18} />}</>
  if (to) return <Link to={to} className={`btn ${kind}`} {...p}>{c}</Link>
  if (href) return <a href={href} target="_blank" rel="noreferrer" className={`btn ${kind}`} {...p}>{c}</a>
  return <button className={`btn ${kind}`} {...p}>{c}</button>
}

// Shows the real figure from the start (crawlers, screenshots, slow devices) and counts up once when first seen.
export function Counter({ n, s, delay = 0 }) {
  const r = useRef(null), seen = useInView(r, { once: true, amount: .3 }), [v, set] = useState(n), d = n % 1 ? 1 : 0
  useEffect(() => {
    if (!seen || matchMedia('(prefers-reduced-motion: reduce)').matches) { set(n); return }
    const c = animate(0, n, { duration: 2.4, delay, ease: [.22, .8, .3, 1], onUpdate: set })
    return () => { c.stop(); set(n) }
  }, [seen, n, delay])
  return <span className="count" ref={r}><i>{n.toFixed(d)}{s}</i><span aria-hidden="true">{v.toFixed(d)}{s}</span></span>
}

export const PageHero = ({ title, hot, text, children }) => (
  <section className="phero"><Ribbons /><div className="wrap">
    <Rise as="h1" text={title} hot={hot} />
    <Reveal now delay={.2}><p className="lead">{text}</p></Reveal>{children}
  </div></section>
)

export const Shot = ({ w, onClick, eager }) => (
  <button type="button" className="shot" onClick={onClick} aria-label={`Open ${w.t}, ${w.d}`}>
    <Drift img={w.img} alt={`${w.t}, ${w.d}, made in ${w.c}`} eager={eager} />
    <span className="cap"><span><b>{w.t}</b><small>{w.d}</small></span><em>{w.c}</em></span>
  </button>
)

export function Lightbox({ list, i, set, compare }) {
  const r = useRef(null), open = i !== null, { labels: t } = useContent()
  useEffect(() => {
    if (!open) return
    r.current.showModal(); window.__lenis?.stop()
    return () => window.__lenis?.start()
  }, [open])
  if (!open) return null
  const w = list[i], go = d => set((i + d + list.length) % list.length)
  const key = e => { if (e.key === 'ArrowRight') go(1); if (e.key === 'ArrowLeft') go(-1) }
  return (
    <dialog ref={r} className="lb" data-lenis-prevent aria-label={w.t} onClose={() => set(null)} onClick={e => e.target === r.current && set(null)} onKeyDown={key}>
      {compare?.(i) && w.before ? <Compare key={w.img} w={w} /> : <motion.img key={w.img} src={src(w.img)} width="1300" height="1040" alt={`${w.t}, ${w.d}`} initial={{ opacity: 0, scale: .97 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: .5, ease }} />}
      <div className="lbbar"><p><b>{w.t}</b> {w.d}, {w.c}</p><div>
        <button className="sq flip" onClick={() => go(-1)} aria-label={t.prev}><Icon n="arrow" /></button>
        <button className="sq" onClick={() => go(1)} aria-label={t.next}><Icon n="arrow" /></button>
        <button className="sq" onClick={() => set(null)} aria-label={t.close}><Icon n="close" /></button>
      </div></div>
    </dialog>
  )
}

// Before and after: drag the handle, or use the arrow keys on it, to reveal the material as it arrived.
export function Compare({ w }) {
  const [x, setX] = useState(50), { labels: t } = useContent()
  return (
    <motion.div className="ba" style={{ '--x': x + '%' }} initial={{ opacity: 0, scale: .97 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: .5, ease }}>
      <img src={src(w.img)} srcSet={`${small(w.img)} 720w, ${src(w.img)} 1000w`} sizes="(max-width: 760px) 92vw, 760px" width="1300" height="1040" alt={`${w.t} after the work, ${w.d}`} loading="lazy" decoding="async" />
      <img className="ba-old" src={src(w.before)} srcSet={`${small(w.before)} 720w, ${src(w.before)} 1000w`} sizes="(max-width: 760px) 92vw, 760px" width="1300" height="1040" alt={`${w.t} before the work`} loading="lazy" decoding="async" />
      <i className="ba-line" aria-hidden="true" />
      <span className={`ba-tag${x < 18 ? ' off' : ''}`}>{t.before}</span><span className={`ba-tag r${x > 82 ? ' off' : ''}`}>{t.after}</span>
      <input type="range" min="0" max="100" value={x} onChange={e => setX(+e.target.value)} onKeyDown={e => e.stopPropagation()} aria-label={t.compare} />
    </motion.div>
  )
}
