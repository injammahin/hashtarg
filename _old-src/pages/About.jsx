import PageHero from '../components/PageHero'
import Reveal from '../components/Reveal'
import Counter from '../components/Counter'
import CTA from '../components/CTA'
import { stats } from '../data'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { faBullseye, faGem, faBolt } from '@fortawesome/free-solid-svg-icons'

const values = [[faBullseye, 'Precision', 'Every slide earns its place. No filler, no noise.'], [faGem, 'Craft', 'Premium design detail that elevates your brand.'], [faBolt, 'Speed', 'Fast turnaround without cutting corners.']]
const team = [['Founder & Creative Lead', 'Presentation strategy'], ['Lead Data Analyst', 'Power BI & Excel'], ['Senior Designer', 'Visual storytelling'], ['Client Success', 'Project delivery']]

export default function About() {
  return (
    <>
      <PageHero eyebrow="About us" title={<>Meet the minds behind the <span className="text-brand">magic.</span></>} text="From a single Fiverr profile in 2020 to a studio trusted by clients across five continents." />
      <section className="container-x py-28 grid lg:grid-cols-2 gap-16">
        <Reveal><h2 className="h-display text-5xl">Our story</h2></Reveal>
        <Reveal delay={0.1} className="space-y-6 text-lg text-black/60">
          <p>Hashtarg started in 2020 with a simple belief: great ideas deserve great delivery. Too many strong businesses were losing deals because of weak slides and confusing data.</p>
          <p>Today we help founders, consultants and teams sharpen their message — through presentations that persuade and reports that make decisions obvious.</p>
        </Reveal>
      </section>
      <section className="bg-ink text-white py-24">
        <div className="container-x grid grid-cols-2 lg:grid-cols-4 gap-10">
          {stats.map((s, i) => <Reveal key={i} delay={i * 0.1}><div className="h-display text-5xl text-brand"><Counter to={s.n} suffix={s.s} /></div><p className="mt-2 text-white/50 text-sm">{s.l}</p></Reveal>)}
        </div>
      </section>
      <section className="container-x py-28">
        <Reveal><span className="eyebrow">Values</span><h2 className="h-display text-5xl mt-6 mb-14">What drives us</h2></Reveal>
        <div className="grid md:grid-cols-3 gap-6">
          {values.map(([ic, t, d], i) => <Reveal key={t} delay={i * 0.1}><div className="card h-full"><FontAwesomeIcon icon={ic} className="text-3xl text-brand" /><h3 className="h-display text-2xl mt-8">{t}</h3><p className="mt-3 text-black/55">{d}</p></div></Reveal>)}
        </div>
      </section>
      <section className="container-x pb-12">
        <Reveal><span className="eyebrow">Team</span><h2 className="h-display text-5xl mt-6 mb-14">The studio</h2></Reveal>
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {team.map(([r, s], i) => (
            <Reveal key={r} delay={i * 0.08}>
              <div className="group">
                <div className="aspect-[3/4] rounded-3xl bg-neutral-100 grid place-items-center overflow-hidden">
                  <svg viewBox="0 0 100 120" className="w-1/2 text-black/15 group-hover:text-brand transition duration-500"><circle cx="50" cy="38" r="22" fill="currentColor" /><path d="M10 120c0-25 18-42 40-42s40 17 40 42z" fill="currentColor" /></svg>
                </div>
                <h3 className="mt-4 font-semibold">{r}</h3><p className="text-sm text-black/50">{s}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </section>
      <CTA />
    </>
  )
}
