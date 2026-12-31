import { useRef } from 'react'
import { motion, useReducedMotion, useScroll, useTransform } from 'framer-motion'
import useCanvas from './useCanvas'
import Icon from './Icon'
import { Rise } from './ui'
import { useContent } from '../content/content'

// Pinned scene scrubbed by scroll: loose digits fall into a sheet, then the sheet grows into a 3D chart.
const NX = 30, NZ = 16, INK = '#3b3426', SAND = '#cdb98d', AMBER = '#e8a000'
const ss = (p, a, b) => { const t = Math.min(1, Math.max(0, (p - a) / (b - a))); return t * t * (3 - 2 * t) }
const rnd = n => { const s = Math.sin(n * 127.1) * 43758.5453; return s - Math.floor(s) }
const PTS = Array.from({ length: NX * NZ }, (_, n) => {
  const i = n % NX, j = Math.floor(n / NX), u = i / (NX - 1), v = j / (NZ - 1)
  const h = (.08 + .62 * u ** 1.7) * (.72 + .28 * Math.sin(i * .62 + j * .35)) * (.55 + .45 * Math.sin(Math.PI * (.2 + v * .7)))
  return { x: u * 3.2 - 1.6, z: v * 1.9 - .95, h, cx: rnd(n) * 4.6 - 2.3, cy: rnd(n + 900) * 2.3 - .75, cz: rnd(n + 1800) * 2.6 - 1.3, d: Math.floor(rnd(n + 50) * 10), hot: rnd(n + 7) > .87, lag: rnd(n + 33) * .1, ph: rnd(n + 77) * 6.28 }
})
let sprites
const makeSprites = () => [INK, SAND, AMBER].map(col => Array.from({ length: 10 }, (_, d) => {
  const c = document.createElement('canvas'); c.width = c.height = 40
  const x = c.getContext('2d'); x.font = '600 32px Figtree, sans-serif'; x.textAlign = 'center'; x.textBaseline = 'middle'; x.fillStyle = col; x.fillText(d, 20, 21)
  return c
}))

function Scene({ progress, anchor }) {
  const cur = useRef(0), last = useRef(0)
  const ref = useCanvas((x, w, h, t) => {
    sprites ||= document.fonts.status === 'loaded' ? makeSprites() : null
    if (!sprites) return
    cur.current += (progress.get() - cur.current) * (1 - .91 ** Math.min(6, (t - last.current) * 60)); last.current = t
    const p = cur.current, wide = w > 960
    const yaw = -.62 + p * 1.05 + Math.sin(t * .25) * .03, pitch = .5 - .12 * ss(p, .5, .85)
    const cy = Math.cos(yaw), sy = Math.sin(yaw), cp = Math.cos(pitch), sp = Math.sin(pitch)
    // On phones the chart fits between the heading and the steps and sits just above the steps; digits fade before reaching them.
    const ol = anchor.current, hd = ol?.previousElementSibling, lim = wide ? h : ol?.offsetTop || h * .7, hb = hd ? hd.offsetTop + hd.offsetHeight : h * .2
    const F = wide ? Math.min(w * .62, h * 1.15) : Math.max(w * .5, Math.min(w * .8, (lim - hb - 48) / .68)), ox = wide ? w * .645 : w / 2, oy = wide ? h * .56 : lim - 32 - F * .44, rise = ss(p, .52, .8)
    const proj = (X, Y, Z) => {
      const a = X * cy - Z * sy, b = X * sy + Z * cy, c = Y * cp + b * sp, e = -Y * sp + b * cp, k = F / (e + 3.1)
      return [ox + a * k, oy - c * k, k, e]
    }
    const list = PTS.map(q => {
      const a = ss(p, .1 + q.lag, .34 + q.lag), wob = 1 - a
      const X = q.cx * wob + q.x * a + Math.sin(t * .5 + q.ph) * .05 * wob, Z = q.cz * wob + q.z * a, Y = q.cy * wob - .32 * a + Math.cos(t * .4 + q.ph) * .06 * wob
      const H = q.h * 1.35 * ss(p, .5 + q.lag, .74 + q.lag) * (1 + .05 * Math.sin(t * 1.4 + q.x * 3 + q.z * 2))
      return { q, b: proj(X, Y, Z), t: proj(X, Y + H, Z), H }
    }).sort((m, n) => n.b[3] - m.b[3])
    for (const { q, b, t: top, H } of list) {
      const hot = q.hot || (rise > 0 && q.x > 1.2), bw = b[2] * .057
      if (H > .004) {
        x.globalAlpha = Math.min(1, H * 14)
        x.fillStyle = hot ? '#e8a000' : '#eadbb8'; x.fillRect(b[0] - bw / 2, top[1], bw, b[1] - top[1])
        x.fillStyle = hot ? '#b87a00' : '#d3bf92'; x.fillRect(b[0] + bw / 6, top[1], bw / 3, b[1] - top[1])
        x.fillStyle = hot ? '#ffcf66' : '#fff6e0'; x.fillRect(top[0] - bw / 2, top[1] - bw * .22, bw, bw * .3)
      }
      const a = 1 - ss(p, .5 + q.lag, .66 + q.lag)
      if (a > .01) {
        const s = b[2] * .085; x.globalAlpha = a * Math.min(1, Math.max(.18, 1.15 - (b[3] + 1.2) * .38)) * (wide ? 1 : Math.min(1, Math.max(0, (lim - 8 - b[1]) / 40)))
        x.drawImage(sprites[q.hot ? 2 : q.ph > 3 ? 0 : 1][q.d], b[0] - s / 2, b[1] - s / 2, s, s)
      }
    }
    x.globalAlpha = 1
  })
  return <canvas ref={ref} aria-hidden="true" />
}

const CUT = [[-.2, -.1, .27, .34], [.36, .43, .57, .64], [.66, .73, 1.1, 1.2]]
function Step({ s, k, p }) {
  const opacity = useTransform(p, CUT[k], [0, 1, 1, 0]), y = useTransform(p, CUT[k], [50, 0, 0, -50])
  return <motion.li style={{ opacity, y }}><span className="tile big"><Icon n={s.icon} s={34} w={1.6} /></span><h3>{s.t}</h3><p>{s.d}</p></motion.li>
}

function Pinned() {
  const { steps, home } = useContent()
  const r = useRef(null), ol = useRef(null), { scrollYProgress: p } = useScroll({ target: r, offset: ['start start', 'end end'] })
  return (
    <section className="story3d" ref={r}><div className="pin"><Scene progress={p} anchor={ol} />
      <div className="wrap"><Rise text={home.story} />
        <ol ref={ol}>{steps.slice(0, 3).map((s, k) => <Step key={k} s={s} k={k} p={p} />)}</ol>
        <div className="rail" aria-hidden="true"><motion.i style={{ scaleX: p }} /></div></div>
    </div></section>
  )
}
export default function Story({ fallback }) { return useReducedMotion() ? fallback : <Pinned /> }
