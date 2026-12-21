import { useEffect, useRef, useState } from 'react'
import { useInView, useReducedMotion } from 'framer-motion'
import Icon from './Icon'
import { src, small } from '../content/content'

// Selected projects as a folding screen: one panel is open, the others wait as narrow slices.
// The next panel opens every 3 seconds, in a loop, while the section is on screen and nobody is pointing at it.
// Pointing at a slice (or focusing or tapping it) opens it. Selecting the open panel shows the full project.
export default function Strips({ list, open }) {
  const [on, set] = useState(0), [hold, setHold] = useState(false), ref = useRef(null)
  const seen = useInView(ref, { amount: .3 }), calm = useReducedMotion(), n = list.length
  useEffect(() => {
    if (!seen || hold || calm || n < 2) return
    const t = setTimeout(() => set((on + 1) % n), 3000)
    return () => clearTimeout(t)
  }, [on, seen, hold, calm, n])
  return (
    <div className="strips" ref={ref} onPointerEnter={e => e.pointerType === 'mouse' && setHold(true)} onPointerLeave={() => setHold(false)} onFocus={e => e.target.matches(':focus-visible') && setHold(true)} onBlur={() => setHold(false)}>{list.map((w, i) => (
      <button key={w.img + w.t} type="button" className={on === i ? 'on' : ''} aria-label={`${on === i ? 'Open' : 'Show'} ${w.t}, ${w.d}`} onPointerEnter={e => e.pointerType === 'mouse' && set(i)} onFocus={e => e.target.matches(':focus-visible') && set(i)} onClick={() => on === i ? open(i) : set(i)}>
        <img src={src(w.img)} srcSet={small(w.img) !== src(w.img) ? `${small(w.img)} 720w, ${src(w.img)} 1300w` : undefined} sizes="(max-width: 760px) 92vw, 760px" width="1300" height="1040" alt="" loading="lazy" decoding="async" />
        <span className="slab">{w.t}</span>
        <span className="scap"><span><b>{w.t}</b><small>{w.d}</small></span><em>{w.c}</em><Icon n="arrow" s={20} /></span>
      </button>
    ))}</div>
  )
}
