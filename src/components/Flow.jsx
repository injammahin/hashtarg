import { useRef } from 'react'
import useCanvas from './useCanvas'
import { Reveal } from './ui'

// Loose points drift in from the left, settle into order and become a calm golden landscape on the right.
const ROWS = 24, COLS = 84
const ss = (x, a, b) => { const t = Math.min(1, Math.max(0, (x - a) / (b - a))); return t * t * (3 - 2 * t) }
const rnd = n => { const s = Math.sin(n * 127.1) * 43758.5453; return s - Math.floor(s) }
const mix = (a, b, t) => a.map((v, i) => Math.round(v + (b[i] - v) * t))
const BACK = [255, 205, 170], MID = [246, 186, 74], FRONT = [226, 146, 0]
const SEED = Array.from({ length: ROWS * COLS }, (_, i) => ({ a: rnd(i) * 6.283, r: rnd(i + 5000), s: .7 + rnd(i + 9000) * 1.5, p: rnd(i + 3000) * 6.283 }))
const LIGHTS = Array.from({ length: 9 }, (_, i) => ({ j: 2 + Math.floor(rnd(i + 40) * (ROWS - 4)), o: i / 9, v: .035 + rnd(i + 70) * .03 }))

export default function Flow({ steps }) {
  const m = useRef({ x: -1, y: 0, k: 0, on: false })
  const ref = useCanvas((c, w, h, t) => {
    const q = m.current, small = w < 760, cols = small ? 48 : COLS, amp = h * .1
    q.k += ((q.on ? 1 : 0) - q.k) * .06
    const Y = (u, v) => {
      const wave = Math.sin(u * 5.2 + t * .32 + v * 2.4) * .62 + Math.sin(u * 9.4 - t * .24 + v * 4.6) * .3
      const lift = q.k ? Math.exp(-((u - q.x) ** 2) * 46 - ((v - q.y) ** 2) * 7) * h * .1 * q.k : 0
      return h * (.4 + .56 * v) - wave * amp * (.45 + u * .9) - ss(u, .25, 1) * h * .23 * (1 - v * .3) - lift
    }
    const X = u => u * w * 1.04 - w * .02
    for (let j = 0; j < ROWS; j++) {
      const v = j / (ROWS - 1), col = v < .5 ? mix(BACK, MID, v * 2) : mix(MID, FRONT, v * 2 - 1), rgb = col.join(), a = .3 + v * .5
      // surface: fine lines over one soft fill
      const g = c.createLinearGradient(0, 0, w, 0)
      g.addColorStop(.2, `rgba(${rgb},0)`); g.addColorStop(.5, `rgba(${rgb},${a * .55})`); g.addColorStop(1, `rgba(${rgb},${a})`)
      c.beginPath()
      for (let i = 0; i <= cols; i++) { const u = .16 + i / cols * .84; i ? c.lineTo(X(u), Y(u, v)) : c.moveTo(X(u), Y(u, v)) }
      c.strokeStyle = g; c.lineWidth = .8 + v * .9; c.stroke()
      if (!j) {
        c.lineTo(X(1), h); c.lineTo(X(.16), h); c.closePath()
        const f = c.createLinearGradient(w * .3, 0, w, 0); f.addColorStop(0, 'rgba(255,240,205,0)'); f.addColorStop(1, 'rgba(255,232,178,.6)')
        c.fillStyle = f; c.fill()
      }
      // points: scattered at first, then exactly on their line
      c.fillStyle = `rgb(${rgb})`
      for (let i = 0; i < cols; i++) {
        const u = i / cols; if (u > .74) break
        const s = SEED[j * COLS + i], e = 1 - ss(u, .06, .5), r = e * h * .17 * (.3 + s.r)
        c.globalAlpha = (.25 + .6 * v) * (1 - ss(u, .46, .74)) * ss(u, -.02, .08)
        c.beginPath(); c.arc(X(u) + Math.cos(s.a + t * .16) * r, Y(u, v) + Math.sin(s.a + t * .16 + s.p) * r * .8, s.s * (.7 + v * .8), 0, 6.283); c.fill()
      }
      c.globalAlpha = 1
      for (const l of LIGHTS) if (l.j === j) {
        const u = .3 + ((l.o + t * l.v) % 1) * .72, k = ss(u, .3, .45) * (1 - ss(u, .92, 1.02)), x = X(u), y = Y(u, v), R = 15 + v * 8
        const o = c.createRadialGradient(x, y, 0, x, y, R); o.addColorStop(0, `rgba(255,190,50,${.6 * k})`); o.addColorStop(1, 'rgba(255,200,80,0)')
        c.fillStyle = o; c.fillRect(x - R, y - R, R * 2, R * 2); c.fillStyle = `rgba(255,255,255,${k})`; c.beginPath(); c.arc(x, y, 2 + v, 0, 6.283); c.fill()
      }
    }
  }, 0, { fps: 40, dpr: 1, calm: true })
  const move = e => { const b = e.currentTarget.getBoundingClientRect(); Object.assign(m.current, { x: (e.clientX - b.left) / b.width, y: Math.min(1, Math.max(0, ((e.clientY - b.top) / b.height - .3) / .6)), on: true }) }
  return (
    <div className="flow">
      <div className="land" onPointerMove={move} onPointerLeave={() => { m.current.on = false }}><canvas ref={ref} aria-hidden="true" /></div>
      <ol className="wrap">{steps.map((s, i) => { const k = s.indexOf(':'); return <li key={i}><Reveal delay={i * .12}><h3>{s.slice(0, k)}</h3><p>{s.slice(k + 1).trim()}</p></Reveal></li> })}</ol>
    </div>
  )
}
