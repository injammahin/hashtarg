import { useState } from 'react'
import PageHero from '../components/PageHero'
import Reveal from '../components/Reveal'
import { services } from '../data'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { faPaperPlane, faCircleCheck } from '@fortawesome/free-solid-svg-icons'

export default function Quote() {
  const [sel, setSel] = useState([]), [sent, setSent] = useState(false)
  const toggle = t => setSel(s => s.includes(t) ? s.filter(x => x !== t) : [...s, t])
  return (
    <>
      <PageHero eyebrow="Get a quote" title={<>Tell us about your <span className="text-brand">project.</span></>} text="We reply within 24 hours with a tailored proposal." />
      <section className="container-x py-24 max-w-4xl">
        <Reveal>
          {sent ? (
            <div className="text-center py-20"><FontAwesomeIcon icon={faCircleCheck} className="text-6xl text-brand" /><h2 className="h-display text-4xl mt-6">Thank you!</h2><p className="mt-3 text-black/60">We'll be in touch within 24 hours.</p></div>
          ) : (
            <form onSubmit={e => { e.preventDefault(); setSent(true) }} className="space-y-10">
              <div>
                <p className="font-semibold mb-4">What do you need?</p>
                <div className="flex flex-wrap gap-3">{services.map(s => <button type="button" key={s.slug} onClick={() => toggle(s.title)} className={`rounded-full px-5 py-3 text-sm border transition ${sel.includes(s.title) ? 'bg-ink text-white border-ink' : 'border-black/20 hover:border-ink'}`}>{s.title}</button>)}</div>
              </div>
              <div className="grid sm:grid-cols-2 gap-8">
                <input required className="input" placeholder="Your name" />
                <input required type="email" className="input" placeholder="Email address" />
                <input className="input" placeholder="Company" />
                <select className="input"><option>Budget</option><option>Under $250</option><option>$250 – $1,000</option><option>$1,000 – $5,000</option><option>$5,000+</option></select>
              </div>
              <textarea rows="5" className="input" placeholder="Project details, deadline, number of slides…" />
              <button className="btn-dark">Send request <FontAwesomeIcon icon={faPaperPlane} /></button>
            </form>
          )}
        </Reveal>
      </section>
    </>
  )
}
