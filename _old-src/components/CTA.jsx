import { Link } from 'react-router-dom'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { faArrowRight } from '@fortawesome/free-solid-svg-icons'
import Reveal from './Reveal'
export default function CTA() {
  return (
    <section className="container-x py-24">
      <Reveal>
        <div className="relative overflow-hidden rounded-[2.5rem] bg-ink text-white p-10 sm:p-16 lg:p-24">
          <svg className="absolute -right-20 -bottom-20 w-96 h-96 spin-slow opacity-20" viewBox="0 0 200 200"><circle cx="100" cy="100" r="90" fill="none" stroke="#E07000" strokeWidth="1" strokeDasharray="4 8" /><circle cx="100" cy="100" r="60" fill="none" stroke="#fff" strokeWidth="1" /><circle cx="100" cy="100" r="30" fill="#E07000" /></svg>
          <span className="eyebrow">Let's work together</span>
          <h2 className="h-display text-4xl sm:text-6xl lg:text-7xl mt-6 max-w-3xl">Ready to hit your <span className="text-brand">target?</span></h2>
          <div className="mt-10 flex flex-wrap gap-4">
            <Link to="/quote" className="btn bg-brand text-white hover:bg-white hover:text-ink">Get a Quote <FontAwesomeIcon icon={faArrowRight} /></Link>
            <Link to="/contact" className="btn border border-white/30 hover:bg-white hover:text-ink">Book a Free Call</Link>
          </div>
        </div>
      </Reveal>
    </section>
  )
}
