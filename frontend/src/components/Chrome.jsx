import { useEffect, useState } from 'react'
import { Link, NavLink, useLocation } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'
import Brand from './Brand'
import Icon from './Icon'
import { Btn } from './ui'
import { subsOf, isGeo } from '../content/seo'
import { useContent } from '../content/content'

const links = site => [[site.navAbout, '/about'], [site.navPortfolio, '/portfolio'], [site.navBlog, '/blog'], [site.navContact, '/contact']]
// The footer lists About first.
const footLinks = links
const social = [['faLinkedinIn', 'LinkedIn', 'linkedin'], ['faInstagram', 'Instagram', 'instagram'], ['faFacebookF', 'Facebook', 'facebook'], ['faXTwitter', 'X', 'x']]
// The first two applications of a service, as one short line.
export const fits = s => s.fit.slice(0, 2).map((x, i) => i ? x.toLowerCase() : x).join(', ')
const Logo = ({ name }) => <img src="/logo.png" width="892" height="210" alt={name} className="logo" />
// The phone menu fades in, then its groups rise one after another.
const SHEET = { hidden: { opacity: 0, y: -10 }, show: { opacity: 1, y: 0, transition: { duration: .3, staggerChildren: .06, delayChildren: .05 } }, exit: { opacity: 0, y: -10, transition: { duration: .2 } } }
const PART = { hidden: { opacity: 0, y: 14 }, show: { opacity: 1, y: 0, transition: { duration: .5, ease: [.16, 1, .3, 1] } } }

export function Nav() {
  const c = useContent(), { services, site, labels, servicePage: t } = c, subs = subsOf(c).filter(s => !isGeo(s))
  const [open, setOpen] = useState(false), [sc, setSc] = useState(false), { pathname } = useLocation()
  useEffect(() => {
    const f = () => setSc(scrollY > 16)
    f(); addEventListener('scroll', f, { passive: true })
    return () => removeEventListener('scroll', f)
  }, [])
  useEffect(() => { setOpen(false); document.activeElement?.blur?.() }, [pathname])
  useEffect(() => {
    if (!open) return
    window.__lenis?.stop()
    const k = e => e.key === 'Escape' && setOpen(false)
    addEventListener('keydown', k)
    return () => { window.__lenis?.start(); removeEventListener('keydown', k) }
  }, [open])
  return (
    <header className={`nav ${sc || open ? 'on' : ''} ${open ? 'open' : ''}`}>
      <div className="wrap">
        <Link to="/" aria-label={site.copyright}><Logo name={site.copyright} /></Link>
        <nav aria-label="Main">
          <div className="drop"><NavLink to="/services">{site.navServices} <Icon n="down" s={14} /></NavLink>
            <div className={`menu ${subs.length ? 'wide' : ''}`}><div>
              <div>{services.map((s, k) => [k > 0 && s.own && !services[k - 1].own && <hr key={k} />, (
                <Link key={s.path} to={s.path}><span className="tile"><Icon n={s.icon} s={26} /></span><span><b>{s.title}</b><small>{fits(s)}</small></span></Link>
              )])}</div>
              {subs.length > 0 && <div className="msub"><small>{t.specialTag}</small>{subs.map(s => <Link key={s.path} to={s.path}>{s.title}</Link>)}</div>}
            </div></div>
          </div>
          {links(site).map(([l, h]) => <NavLink key={h} to={h}>{l}</NavLink>)}
        </nav>
        <div className="navcta"><Btn to="/get-a-quote" kind="line" icon={null}>{site.quote}</Btn><Btn to="/book" icon={null}>{site.book}</Btn></div>
        <button className={`burger ${open ? 'x' : ''}`} onClick={() => setOpen(!open)} aria-expanded={open} aria-label={labels.menu}><i /><i /></button>
      </div>
      <AnimatePresence>{open && (
        <motion.div className="sheet" data-lenis-prevent variants={SHEET} initial="hidden" animate="show" exit="exit">
          <motion.div variants={PART}><small className="mlab">{site.navServices}</small>
            <div className="smain">{services.map(s => <NavLink key={s.path} to={s.path}><span className="tile"><Icon n={s.icon} s={24} /></span><span><b>{s.title}</b><small>{fits(s)}</small></span><Icon n="arrow" s={16} /></NavLink>)}</div></motion.div>
          {subs.length > 0 && <motion.div variants={PART} className="ssub"><small className="mlab">{t.specialTag}</small><div>{subs.map(s => <NavLink key={s.path} to={s.path}>{s.title}</NavLink>)}</div></motion.div>}
          <motion.div variants={PART} className="slinks">{links(site).map(([l, h]) => <NavLink key={h} to={h}>{l}<Icon n="arrow" s={16} /></NavLink>)}</motion.div>
          <motion.div variants={PART} className="scta"><Btn to="/get-a-quote" kind="line">{site.quote}</Btn><Btn to="/book" kind="amber" icon="call">{site.book}</Btn></motion.div>
          <motion.div variants={PART} className="ssoc"><a className="mail" href={`mailto:${site.email}`}>{site.email}</a>{social.filter(x => site[x[2]]).map(([i, l, h]) => <a key={l} className="sq" href={site[h]} target="_blank" rel="noreferrer" aria-label={l}><Brand i={i} /></a>)}</motion.div>
        </motion.div>
      )}</AnimatePresence>
    </header>
  )
}

export const WhatsApp = () => {
  const { site } = useContent(), num = site.whatsapp.replace(/\D/g, '')
  const p = { className: 'wa', 'aria-label': site.waAria }, c = <><Brand i="faWhatsapp" /><span>{site.waLabel}</span></>
  return num
    ? <a {...p} href={`https://wa.me/${num}?text=${encodeURIComponent(site.waText)}`} target="_blank" rel="noreferrer">{c}</a>
    : <Link {...p} to="/contact">{c}</Link>
}

export function Footer() {
  const c = useContent(), { services, site } = c, geo = subsOf(c).filter(isGeo)
  return (
    <footer><div className="wrap">
      <div className="fcta"><div><b>{site.footTitle}</b>{site.footText}</div><div className="row"><Btn to="/get-a-quote">{site.quote}</Btn><Btn to="/book" kind="line" icon="call">{site.book}</Btn></div></div>
      <div className="fgrid">
        <div><Logo name={site.copyright} /><p>{site.footer}</p></div>
        <div><h3>{site.footServices}</h3>{services.map(s => <Link key={s.path} to={s.path}>{s.title}</Link>)}</div>
        <div><h3>{site.footCompany}</h3>{footLinks(site).map(([l, h]) => <Link key={h} to={h}>{l}</Link>)}</div>
        <div><h3>{site.footContact}</h3><a href={`mailto:${site.email}`}>{site.email}</a><Link to="/get-a-quote">{site.quote}</Link><Link to="/book">{site.book}</Link>
          <div className="soc">{social.filter(x => site[x[2]]).map(([i, l, h]) => <a key={l} className="sq" href={site[h]} target="_blank" rel="noreferrer" aria-label={l}><Brand i={i} /></a>)}</div></div>
      </div>
      {geo.length > 0 && <nav className="fspec" aria-label={site.footWhere}><h3>{site.footWhere}</h3><div>{geo.map(s => <Link key={s.path} to={s.path}>{s.title}</Link>)}</div></nav>}
      <div className="fbot"><p>© {new Date().getFullYear()} {site.copyright}</p>
        {site.creditName && <p className="credit">{site.creditText} {site.creditUrl ? <a href={site.creditUrl} target="_blank" rel="noopener">{site.creditName}</a> : site.creditName}</p>}
        <nav aria-label="Legal"><Link to="/privacy-policy">{site.privacyLink}</Link><Link to="/terms-and-conditions">{site.termsLink}</Link></nav></div>
    </div></footer>
  )
}
