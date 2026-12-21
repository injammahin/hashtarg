import { useEffect, useRef, useState } from 'react'
import { useInView } from 'framer-motion'
export default function Counter({ to, suffix }) {
  const ref = useRef(null), inView = useInView(ref, { once: true })
  const [v, setV] = useState(0)
  useEffect(() => {
    if (!inView) return
    let raf, start
    const step = (t) => { start ??= t; const p = Math.min((t - start) / 1600, 1); setV(to * (1 - Math.pow(1 - p, 3))); if (p < 1) raf = requestAnimationFrame(step) }
    raf = requestAnimationFrame(step); return () => cancelAnimationFrame(raf)
  }, [inView, to])
  return <span ref={ref}>{Number.isInteger(to) ? Math.round(v) : v.toFixed(1)}{suffix}</span>
}
