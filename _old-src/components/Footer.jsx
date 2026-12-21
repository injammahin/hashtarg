import { Link } from 'react-router-dom'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { faLinkedinIn, faInstagram, faXTwitter, faBehance } from '@fortawesome/free-brands-svg-icons'
import Logo from './Logo'
import { services } from '../data'
export default function Footer() {
  return (
    <footer className="bg-ink text-white pt-20 pb-10">
      <div className="container-x">
        <div className="grid gap-12 md:grid-cols-4">
          <div className="md:col-span-2">
            <Logo light />
            <p className="mt-6 max-w-sm text-white/50">Presentations and data insights, precisely crafted. Sharpen your message. Hit your target.</p>
            <div className="mt-8 flex gap-3">
              {[faLinkedinIn, faInstagram, faXTwitter, faBehance].map((ic, i) => (
                <a key={i} href="#" className="w-11 h-11 grid place-items-center rounded-full border border-white/15 hover:bg-brand hover:border-brand transition"><FontAwesomeIcon icon={ic} /></a>
              ))}
            </div>
          </div>
          <div>
            <h4 className="text-sm uppercase tracking-widest text-white/40 mb-5">Services</h4>
            <ul className="space-y-3">{services.map(s => <li key={s.slug}><Link to="/services" className="text-white/70 hover:text-brand">{s.title}</Link></li>)}</ul>
          </div>
          <div>
            <h4 className="text-sm uppercase tracking-widest text-white/40 mb-5">Studio</h4>
            <ul className="space-y-3">{[['About', '/about'], ['Portfolio', '/portfolio'], ['Blog', '/blog'], ['Careers', '/careers'], ['Contact', '/contact']].map(([l, h]) => <li key={h}><Link to={h} className="text-white/70 hover:text-brand">{l}</Link></li>)}</ul>
            <a href="mailto:info@hashtarg.com" className="block mt-6 text-brand">info@hashtarg.com</a>
          </div>
        </div>
        <div className="mt-20 border-t border-white/10 pt-8 flex flex-col sm:flex-row justify-between gap-4 text-sm text-white/40">
          <p>© {new Date().getFullYear()} Hashtarg. All rights reserved.</p>
          <p>Crafted with precision.</p>
        </div>
      </div>
    </footer>
  )
}
