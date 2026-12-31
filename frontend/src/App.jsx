import { lazy, Suspense, useEffect, useState } from 'react'
import { Routes, Route, useLocation } from 'react-router-dom'
import { AnimatePresence, motion, MotionConfig } from 'framer-motion'
import Lenis from 'lenis'
import { Nav, Footer, WhatsApp } from './components/Chrome'
import { Prompts, Seo } from './components/Convert'
import { startAnalytics, visit } from './lead'
import { startVisits, view } from './visits'
import Home from './pages/Home'
import { boot } from './components/ui'
import { useContent } from './content/content'
import { subsOf } from './content/seo'
// Only the home page is in the first download. The other pages follow once the browser is idle.
const rest = () => import('./pages/Rest'), book = () => import('./booking/Book')
const page = n => lazy(() => rest().then(m => ({ default: m[n] })))
const Services = page('Services'), Service = page('Service'), Portfolio = page('Portfolio'), About = page('About'), Contact = page('Contact'), Book = lazy(book)
const loadBlog = () => import('./blog/Blog'), Blog = lazy(() => loadBlog().then(m => ({ default: m.Blog }))), Post = lazy(() => loadBlog().then(m => ({ default: m.Post }))), Quote = lazy(() => import('./pages/Quote'))
const legal = () => import('./pages/Legal'), Legal = lazy(legal), NotFound = lazy(() => legal().then(m => ({ default: m.NotFound })))
const Admin = lazy(() => import('./admin/Admin'))

export default function App() {
  return useLocation().pathname.startsWith('/admin') ? <Suspense fallback={null}><Admin /></Suspense> : <Site />
}

function Site() {
  const c = useContent(), { services } = c, loc = useLocation(), path = loc.pathname.replace(/\/+$/, '').toLowerCase()
  useEffect(() => {
    history.scrollRestoration = 'manual'; visit(); startAnalytics(); startVisits()
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const l = window.__lenis = new Lenis({ lerp: .16, autoRaf: true })
    return () => { l.destroy(); window.__lenis = null }
  }, [])
  useEffect(() => { requestAnimationFrame(() => setTimeout(() => { boot.on = false }, 600)) }, [])
  useEffect(() => { view(loc.pathname) }, [loc.pathname])
  useEffect(() => { const t = setTimeout(() => { rest(); book(); loadBlog() }, 2500); return () => clearTimeout(t) }, [])
  const top = () => { window.__lenis?.scrollTo(0, { immediate: true, force: true }); window.scrollTo(0, 0) }
  return (
    <MotionConfig reducedMotion="user">
      <Seo />
      <>
      <Nav />
      <AnimatePresence mode="wait" initial={false} onExitComplete={top}>
        <motion.main key={path} initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: .25 }}>
          <Suspense fallback={<div style={{ minHeight: '100vh' }} />}><Routes location={loc}>
            <Route path="/" element={<Home />} />
            <Route path="/services" element={<Services />} />
            {[...services, ...subsOf(c)].map(s => <Route key={s.path} path={s.path} element={<Service path={s.path} />} />)}
            <Route path="/portfolio" element={<Portfolio />} />
            <Route path="/about" element={<About />} />
            <Route path="/book" element={<Book />} />
            <Route path="/contact" element={<Contact />} />
            <Route path="/get-a-quote" element={<Quote />} />
            <Route path="/blog" element={<Blog />} />
            <Route path="/blog/:slug" element={<Post />} />
            <Route path="/privacy-policy" element={<Legal k="privacy" />} />
            <Route path="/terms-and-conditions" element={<Legal k="terms" />} />
            <Route path="*" element={<NotFound />} />
          </Routes></Suspense>
        </motion.main>
      </AnimatePresence>
      <Footer />
      <WhatsApp /><Prompts />
      </>
    </MotionConfig>
  )
}
