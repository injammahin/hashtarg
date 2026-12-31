import { useEffect, useRef } from 'react'
import { useContent, small } from '../content/content'

// The portfolio on the inside of a slowly turning cylinder. Drag to spin, scroll to nudge it, click to open a project.
export default function Arc({ open }) {
  const { work } = useContent(), box = useRef(null), ring = useRef(null), moved = useRef(0)
  const n = work.length ? 16 : 0 // 16 cards, picked evenly across all projects, keep the opening download small
  useEffect(() => {
    const el = box.current, r = ring.current, cards = [...r.children]
    if (!cards.length) return
    const still = matchMedia('(prefers-reduced-motion: reduce)').matches, step = 360 / cards.length
    let R = 0, a = 0, v = 0, drag = null, raf = 0, last = 0, born = 0, sy = scrollY
    const size = () => {
      const w = Math.max(190, Math.min(400, el.clientWidth * .215))
      R = w * 1.045 / (2 * Math.tan(Math.PI / cards.length))
      el.style.setProperty('--w', w + 'px')
      cards.forEach((c, i) => { c.style.transform = `translate(-50%, -50%) rotateY(${i * step}deg) translateZ(${-R}px)` })
      place(1)
    }
    const place = k => {
      const turn = a - (1 - k) * 70
      r.style.transform = `translateZ(${R - 260 - (1 - k) * 500}px) rotateY(${turn}deg)`
      cards.forEach((c, i) => { const t = Math.abs(((i * step + turn) % 360 + 540) % 360 - 180); const on = t < 74; if (c._on !== on) { c._on = on; c.style.visibility = on ? 'visible' : 'hidden' } })
    }
    const loop = t => {
      const dt = Math.min(50, t - (last || t)) / 16.7; last = t; born ||= t
      if (!drag) { v *= .95 ** dt; a += (.045 + v) * dt }
      v += (scrollY - sy) * .0012; sy = scrollY
      place(1 - (1 - Math.min(1, (t - born) / 2200)) ** 4)
      raf = requestAnimationFrame(loop)
    }
    const ro = new ResizeObserver(size); ro.observe(el)
    const io = new IntersectionObserver(([e]) => { cancelAnimationFrame(raf); last = 0; if (e.isIntersecting && !still) raf = requestAnimationFrame(loop) }); io.observe(el)
    const down = e => { drag = { x: e.clientX }; moved.current = 0; v = 0 }
    const move = e => { if (!drag) return; const d = (e.clientX - drag.x) * .055; drag.x = e.clientX; moved.current += Math.abs(d); a += d; v = d * .6; if (still) place(1) }
    const up = () => { drag = null }
    el.addEventListener('pointerdown', down); addEventListener('pointermove', move); addEventListener('pointerup', up); addEventListener('pointercancel', up)
    return () => { cancelAnimationFrame(raf); ro.disconnect(); io.disconnect(); el.removeEventListener('pointerdown', down); removeEventListener('pointermove', move); removeEventListener('pointerup', up); removeEventListener('pointercancel', up) }
  }, [n])
  return (
    <div className="arc" ref={box} aria-hidden="true"><div ref={ring}>
      {Array.from({ length: n }, (_, i) => { const k = Math.floor(i * work.length / n) % work.length, w = work[k].img; return <img key={i} src={small(w)} srcSet={/^[\w-]+$/.test(w) ? `/work/t/${w}.webp 360w, ${small(w)} 720w` : undefined} sizes="(max-width: 760px) 120px, 340px" width="360" height="288" fetchpriority={i < 6 ? 'high' : 'low'} decoding="async" alt={`${work[k].t}, ${work[k].c} project`} draggable="false" onClick={() => moved.current < 1 && open(k)} /> })}
    </div></div>
  )
}
