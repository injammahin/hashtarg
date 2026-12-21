import PageHero from '../components/PageHero'
import Reveal from '../components/Reveal'
import CTA from '../components/CTA'
import { services } from '../data'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { faCheck } from '@fortawesome/free-solid-svg-icons'

const process = [['Brief', 'We learn your goal, audience and brand.'], ['Structure', 'We map the story and data flow.'], ['Design', 'We craft every slide and visual.'], ['Deliver', 'Revisions until it is exactly right.']]

export default function Services() {
  return (
    <>
      <PageHero eyebrow="Services" title={<>Services we <span className="text-brand">offer.</span></>} text="Four focused disciplines. One goal: make your message land." />
      <section className="container-x py-20 divide-y divide-black/10">
        {services.map((s, i) => (
          <Reveal key={s.slug}>
            <div id={s.slug} className="grid lg:grid-cols-12 gap-8 py-16 group">
              <div className="lg:col-span-1 h-display text-2xl text-black/20 group-hover:text-brand transition">0{i + 1}</div>
              <div className="lg:col-span-5">
                <span className="w-14 h-14 grid place-items-center rounded-2xl bg-ink text-white text-xl group-hover:bg-brand transition"><FontAwesomeIcon icon={s.icon} /></span>
                <h2 className="h-display text-4xl mt-6">{s.title}</h2>
                <p className="mt-4 text-black/60 text-lg">{s.short}</p>
              </div>
              <ul className="lg:col-span-6 grid sm:grid-cols-2 gap-4 self-center">
                {s.points.map(p => <li key={p} className="flex items-center gap-3 rounded-2xl border border-black/10 px-5 py-4"><FontAwesomeIcon icon={faCheck} className="text-brand" />{p}</li>)}
              </ul>
            </div>
          </Reveal>
        ))}
      </section>
      <section className="bg-ink text-white py-28">
        <div className="container-x">
          <Reveal><span className="eyebrow">Process</span><h2 className="h-display text-5xl mt-6 mb-14">How we work</h2></Reveal>
          <div className="grid md:grid-cols-4 gap-6">
            {process.map(([t, d], i) => <Reveal key={t} delay={i * 0.1}><div className="border-t border-white/20 pt-6"><span className="text-brand text-sm">Step 0{i + 1}</span><h3 className="h-display text-2xl mt-3">{t}</h3><p className="mt-2 text-white/50">{d}</p></div></Reveal>)}
          </div>
        </div>
      </section>
      <CTA />
    </>
  )
}
