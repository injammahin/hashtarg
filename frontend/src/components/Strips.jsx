import { useEffect, useRef, useState } from 'react'
import { useInView, useReducedMotion } from 'framer-motion'
import Icon from './Icon'
import { src, small, useContent } from '../content/content'

// Selected projects as a folding screen: one panel is open, the others wait as narrow slices.
// The next panel opens every 3 seconds, in a loop, while the section is on screen and nobody is pointing at it.
// Pointing at a slice (or focusing or tapping it) opens it. Selecting the open panel shows the full project.
export default function Strips({ list, open }) {
  const [on, set] = useState(0), [hold, setHold] = useState(false), ref = useRef(null)
  const seen = useInView(ref, { amount: .3 }), calm = useReducedMotion(), n = list.length, { labels: t } = useContent()
  useEffect(() => {
    if (!seen || hold || calm || n < 2) return
    const t = setTimeout(() => set((on + 1) % n), 3000)
    return () => clearTimeout(t)
  }, [on, seen, hold, calm, n])
  return (
    <div className="strips" ref={ref} onPointerEnter={e => e.pointerType === 'mouse' && setHold(true)} onPointerLeave={() => setHold(false)} onFocus={e => e.target.matches(':focus-visible') && setHold(true)} onBlur={() => setHold(false)}>{list.map((w, i) => (
      <button key={w.img + w.t} type="button" className={(on === i ? 'on' : '') + (w.before ? ' has-ba' : '')} aria-label={`${on === i ? 'Open' : 'Show'} ${w.t}, ${w.d}`} onPointerEnter={e => e.pointerType === 'mouse' && set(i)} onPointerMove={e => { if (on !== i || !w.before) return; const b = e.currentTarget.getBoundingClientRect(); e.currentTarget.style.setProperty('--x', Math.min(100, Math.max(0, (e.clientX - b.left) / b.width * 100)) + '%') }} onFocus={e => e.target.matches(':focus-visible') && set(i)} onClick={() => on === i ? open(i) : set(i)}>
        <img src={src(w.img)} srcSet={small(w.img) !== src(w.img) ? `${small(w.img)} 720w, ${src(w.img)} 1000w` : undefined} sizes="(max-width: 760px) 92vw, 760px" width="1300" height="1040" alt={`${w.t}, ${w.c} project${w.before ? ' after redesign' : ''}`} loading="lazy" decoding="async" />
        {w.before && <><img className="ba-old" src={src(w.before)} width="1300" height="1040" alt={`${w.t} before redesign`} loading="lazy" decoding="async" /><i className="ba-line" aria-hidden="true" /><span className="ba-tag">{t.before}</span><span className="ba-tag r">{t.after}</span></>}
        <span className="slab">{w.t}</span>
        <span className="scap"><span><b>{w.t}</b><small>{w.d}</small></span><em>{w.c}</em><Icon n="arrow" s={20} /></span>
      </button>
    ))}</div>
  )
}
