import { useEffect, useState } from 'react'
import { Link, NavLink, useLocation } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'
import Logo from './Logo'

const links = [['Home', '/'], ['About', '/about'], ['Services', '/services'], ['Portfolio', '/portfolio'], ['Blog', '/blog'], ['Careers', '/careers'], ['Contact', '/contact']]

export default function Navbar() {
  const [open, setOpen] = useState(false), [scrolled, setScrolled] = useState(false)
  const { pathname } = useLocation()
  const dark = !scrolled && !open
  useEffect(() => { const f = () => setScrolled(window.scrollY > 40); f(); window.addEventListener('scroll', f); return () => window.removeEventListener('scroll', f) }, [])
  useEffect(() => { setOpen(false); window.scrollTo(0, 0) }, [pathname])
  return (
    <header className={`fixed inset-x-0 top-0 z-50 transition-all duration-500 ${scrolled ? 'bg-white/80 backdrop-blur-xl border-b border-black/5 py-3' : 'py-6'}`}>
      <nav className="container-x flex items-center justify-between">
        <Link to="/"><Logo light={dark} /></Link>
        <ul className="hidden lg:flex items-center gap-8">
          {links.map(([l, h]) => (
            <li key={h}><NavLink to={h} end className={({ isActive }) => `relative text-sm font-medium transition-colors after:absolute after:left-0 after:-bottom-1 after:h-px after:bg-brand after:transition-all ${isActive ? 'text-brand after:w-full' : `${dark ? 'text-white/80 hover:text-white' : 'text-ink/70 hover:text-ink'} after:w-0 hover:after:w-full`}`}>{l}</NavLink></li>
          ))}
        </ul>
        <Link to="/quote" className={`hidden lg:inline-flex btn py-3 ${dark ? 'bg-white text-ink hover:bg-brand hover:text-white' : 'bg-ink text-white hover:bg-brand'}`}>Get a Quote</Link>
        <button onClick={() => setOpen(!open)} className="lg:hidden w-10 h-10 flex flex-col justify-center gap-1.5 z-50" aria-label="Menu">
          {[0, 1].map(i => <span key={i} className={`h-0.5 w-7 transition-all ${dark ? 'bg-white' : 'bg-ink'} ${open ? (i ? '-rotate-45 -translate-y-1' : 'rotate-45 translate-y-1') : ''}`} />)}
        </button>
      </nav>
      <AnimatePresence>
        {open && (
          <motion.div initial={{ clipPath: 'circle(0% at 100% 0%)' }} animate={{ clipPath: 'circle(150% at 100% 0%)' }} exit={{ clipPath: 'circle(0% at 100% 0%)' }} transition={{ duration: 0.6 }}
            className="lg:hidden fixed inset-0 bg-white pt-28 px-6">
            {[...links, ['Get a Quote', '/quote']].map(([l, h], i) => (
              <motion.div key={h} initial={{ opacity: 0, x: 30 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.1 + i * 0.05 }}>
                <Link to={h} className="block h-display text-4xl py-2 hover:text-brand">{l}</Link>
              </motion.div>
            ))}
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  )
}
