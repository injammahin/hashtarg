import useCanvas from './useCanvas'

// Twisting sheets of light. Each is a bundle of hairlines whose width follows a sine, so it pinches where it turns over.
const R = [
  { a: .66, b: .92, w: .085, k: 3.4, p: .4, v: .16, c: '240,160,10' },
  { a: .84, b: 1.06, w: .07, k: 2.6, p: 2.2, v: -.13, c: '255,132,72' },
  { a: .97, b: 1, w: .05, k: 4.2, p: 1.1, v: .2, c: '226,150,0' },
  { a: -.06, b: .13, w: .075, k: 3, p: 2.8, v: .15, c: '255,150,96' },
  { a: .1, b: .29, w: .06, k: 3.8, p: .2, v: -.17, c: '244,178,40' },
]
const N = 30, M = 22

export default function Ribbons() {
  const ref = useCanvas((x, w, h, t) => {
    const W = Math.max(w, 760), ox = (w - W) / 2
    x.lineWidth = 3
    for (const r of R) {
      x.strokeStyle = `rgba(${r.c},.05)`
      for (let j = 0; j <= N; j++) {
        const u = j / N * 2 - 1
        x.beginPath()
        for (let i = 0; i <= M; i++) {
          const s = i / M
          const cx = r.a + (r.b - r.a) * s + .022 * Math.sin(t * r.v * 1.7 + s * 3 + r.p)
          const hw = r.w * Math.sin(s * r.k + r.p + t * r.v) + .006
          const px = ox + W * (cx + u * hw + .012 * u * u * Math.cos(s * 4 + t * r.v)), py = h * (s * 1.1 - .05)
          i ? x.lineTo(px, py) : x.moveTo(px, py)
        }
        x.stroke()
      }
    }
  }, 0, { fps: 30, dpr: 1, calm: true })
  return <div className="ribbons" aria-hidden="true"><i /><i /><i /><canvas ref={ref} /></div>
}
