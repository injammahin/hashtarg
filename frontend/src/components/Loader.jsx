import { useEffect, useRef, useState } from 'react'
import logo from '../assets/hashtarg-logo.png'
import { loaded } from '../content/content'
import './Loader.css'

// onExit fires as the loader starts to dissolve, so the hero can animate in behind it.
export default function Loader({ minTime = 1500, onExit }) {
  const [exit, setExit] = useState(false), [gone, setGone] = useState(false), cb = useRef(onExit)
  cb.current = onExit

  useEffect(() => {
    const start = Date.now()
    let t
    const finish = () => { clearTimeout(t); t = setTimeout(() => setExit(true), Math.max(0, minTime - (Date.now() - start))) }
    t = setTimeout(() => setExit(true), 4000) // never trap a slow connection
    Promise.all([document.fonts.ready, loaded]).then(finish)
    return () => clearTimeout(t)
  }, [minTime])

  useEffect(() => {
    if (gone) return
    document.body.style.overflow = 'hidden'
    return () => { document.body.style.overflow = '' }
  }, [gone])

  useEffect(() => {
    if (!exit) return
    cb.current?.()
    const t = setTimeout(() => setGone(true), 1350)
    return () => clearTimeout(t)
  }, [exit])

  if (gone) return null
  return (
    <div className={`ht-loader ${exit ? 'ht-exit' : ''}`} role="status" aria-label="Loading">
      <div className="ht-stage" style={{ '--logo': `url(${logo})` }}>
        <span className="ht-ring" /><span className="ht-ring ht-ring--2" />
        <img src={logo} alt="" className="ht-icon" draggable="false" />
        <img src={logo} alt="" className="ht-text" draggable="false" />
        <span className="ht-shine" />
      </div>
      <div className="ht-bar"><span /></div>
    </div>
  )
}
