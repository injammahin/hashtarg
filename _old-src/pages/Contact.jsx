import PageHero from '../components/PageHero'
import Reveal from '../components/Reveal'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { faEnvelope, faCalendarCheck, faGlobe, faArrowRight } from '@fortawesome/free-solid-svg-icons'

const items = [[faEnvelope, 'Email', 'info@hashtarg.com', 'mailto:info@hashtarg.com'], [faCalendarCheck, 'Book a free call', 'Schedule on Calendly', 'https://calendly.com/'], [faGlobe, 'Working worldwide', 'Remote studio, all time zones', null]]

export default function Contact() {
  return (
    <>
      <PageHero eyebrow="Contact" title={<>Let's <span className="text-brand">talk.</span></>} text="Have a deck, a dataset or a deadline? We'd love to hear about it." />
      <section className="container-x py-24 grid lg:grid-cols-2 gap-16">
        <div className="space-y-6">
          {items.map(([ic, t, v, h], i) => (
            <Reveal key={t} delay={i * 0.1}>
              <a href={h || undefined} target={h?.startsWith('http') ? '_blank' : undefined} rel="noreferrer" className="card flex items-center gap-6 group">
                <span className="w-14 h-14 shrink-0 grid place-items-center rounded-2xl bg-ink text-white group-hover:bg-brand transition"><FontAwesomeIcon icon={ic} /></span>
                <div className="flex-1"><p className="text-sm text-black/50">{t}</p><p className="font-semibold text-lg">{v}</p></div>
                {h && <FontAwesomeIcon icon={faArrowRight} className="text-black/30 group-hover:text-brand group-hover:translate-x-1 transition" />}
              </a>
            </Reveal>
          ))}
        </div>
        <Reveal delay={0.2}>
          <form onSubmit={e => { e.preventDefault(); e.target.reset(); alert('Thanks! We will reply soon.') }} className="space-y-8">
            <input required className="input" placeholder="Your name" />
            <input required type="email" className="input" placeholder="Email address" />
            <textarea required rows="5" className="input" placeholder="Your message" />
            <button className="btn-dark">Send message <FontAwesomeIcon icon={faArrowRight} /></button>
          </form>
        </Reveal>
      </section>
    </>
  )
}
