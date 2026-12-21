import PageHero from '../components/PageHero'
import Reveal from '../components/Reveal'
import { jobs } from '../data'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { faArrowRight } from '@fortawesome/free-solid-svg-icons'

export default function Careers() {
  return (
    <>
      <PageHero eyebrow="Careers" title={<>Join the <span className="text-brand">studio.</span></>} text="We're a remote-first team of designers and analysts who care about craft." />
      <section className="container-x py-24">
        {jobs.map((j, i) => (
          <Reveal key={j.t} delay={i * 0.1}>
            <a href={`mailto:info@hashtarg.com?subject=Application: ${j.t}`} className="group flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-black/10 py-10 hover:px-6 transition-all duration-500 hover:bg-ink hover:text-white rounded-2xl">
              <h3 className="h-display text-3xl sm:text-4xl">{j.t}</h3>
              <div className="flex items-center gap-6"><span className="text-black/50 group-hover:text-white/60">{j.type}</span><span className="w-12 h-12 rounded-full grid place-items-center border border-current group-hover:bg-brand group-hover:border-brand"><FontAwesomeIcon icon={faArrowRight} className="-rotate-45 group-hover:rotate-0 transition" /></span></div>
            </a>
          </Reveal>
        ))}
        <p className="mt-12 text-black/50">Don't see your role? Send your portfolio to <a href="mailto:info@hashtarg.com" className="text-brand">info@hashtarg.com</a></p>
      </section>
    </>
  )
}
