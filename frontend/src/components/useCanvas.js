import { useEffect, useRef } from 'react'

// Runs draw(ctx, w, h, seconds, still) only while on screen. `fps` caps decoration, `calm` pauses it while the page scrolls. Reduced motion renders a still frame.
export default function useCanvas(draw, dep, { fps = 60, dpr = 1.25, calm = false } = {}) {
  const ref = useRef(null), fn = useRef(draw), repaint = useRef(null)
  fn.current = draw
  useEffect(() => {
    const c = ref.current, ctx = c.getContext('2d')
    const still = matchMedia('(prefers-reduced-motion: reduce)').matches
    let raf = 0, w = 0, h = 0, on = false
    const paint = t => { ctx.clearRect(0, 0, w, h); fn.current(ctx, w, h, t / 1000, still) }
    let then = 0
    const loop = t => { if (t - then > 1000 / fps - 6 && !(calm && window.__lenis?.isScrolling)) { then = t; paint(t) } raf = requestAnimationFrame(loop) }
    repaint.current = () => still && paint(0)
    const ro = new ResizeObserver(() => {
      const d = Math.min(devicePixelRatio || 1, dpr)
      w = c.clientWidth; h = c.clientHeight; c.width = w * d; c.height = h * d
      ctx.setTransform(d, 0, 0, d, 0, 0); paint(still ? 0 : performance.now())
    })
    ro.observe(c)
    const io = new IntersectionObserver(([e]) => {
      if (still || e.isIntersecting === on) return
      on = e.isIntersecting; cancelAnimationFrame(raf)
      if (on) raf = requestAnimationFrame(loop)
    })
    io.observe(c)
    return () => { cancelAnimationFrame(raf); ro.disconnect(); io.disconnect() }
  }, [])
  useEffect(() => { repaint.current?.() }, [dep])
  return ref
}
