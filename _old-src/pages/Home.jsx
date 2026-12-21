import { Link } from 'react-router-dom'
import { motion, useScroll, useTransform } from 'framer-motion'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { faArrowRight, faArrowDown, faStar, faQuoteLeft } from '@fortawesome/free-solid-svg-icons'
import Reveal from '../components/Reveal'
import Counter from '../components/Counter'
import CTA from '../components/CTA'
import { services, stats, work, reviews } from '../data'

const words = ['Sharpen', 'your', 'message.']

export default function Home() {
  const { scrollY } = useScroll()
  const y = useTransform(scrollY, [0, 600], [0, 180])
  return (
    <>
      <section className="relative min-h-screen bg-ink text-white overflow-hidden flex items-center grain">
        <motion.div style={{ y }} className="absolute right-[-10%] top-1/2 -translate-y-1/2 w-[38rem] h-[38rem] hidden md:block">
          <svg viewBox="0 0 400 400" className="w-full h-full">
            <g className="spin-slow" style={{ transformOrigin: '200px 200px' }}>
              <circle cx="200" cy="200" r="190" fill="none" stroke="rgba(255,255,255,.12)" strokeDasharray="2 10" />
              <circle cx="200" cy="10" r="6" fill="#E07000" />
            </g>
            <circle cx="200" cy="200" r="140" fill="none" stroke="rgba(255,255,255,.15)" />
            <circle cx="200" cy="200" r="90" fill="none" stroke="rgba(224,112,0,.5)" />
            <circle cx="200" cy="200" r="40" fill="#E07000" className="float" />
            <path d="M200 0v400M0 200h400" stroke="rgba(255,255,255,.08)" />
          </svg>
        </motion.div>
        <div className="container-x relative pt-28">
          <motion.span initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="eyebrow">Presentations & Data Insights</motion.span>
          <h1 className="h-display text-[13vw] sm:text-8xl lg:text-[9rem] mt-6">
            {words.map((w, i) => (
              <span key={i} className="inline-block overflow-hidden mr-[0.2em] align-bottom">
                <motion.span className="inline-block" initial={{ y: '110%' }} animate={{ y: 0 }} transition={{ duration: 1, delay: 0.15 * i, ease: [0.22, 1, 0.36, 1] }}>{w}</motion.span>
              </span>
            ))}
            <br />
            <span className="inline-block overflow-hidden align-bottom">
              <motion.span className="inline-block text-brand" initial={{ y: '110%' }} animate={{ y: 0 }} transition={{ duration: 1, delay: 0.5, ease: [0.22, 1, 0.36, 1] }}>Hit your target.</motion.span>
            </span>
          </h1>
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.9 }} className="mt-10 flex flex-col sm:flex-row sm:items-center gap-8">
            <p className="max-w-md text-white/60 text-lg">We design presentations and data reports that make businesses, consultants and teams impossible to ignore.</p>
            <div className="flex gap-4">
              <Link to="/quote" className="btn bg-brand text-white hover:bg-white hover:text-ink">Start a project <FontAwesomeIcon icon={faArrowRight} /></Link>
            </div>
          </motion.div>
        </div>
        <a href="#intro" className="absolute bottom-10 left-1/2 -translate-x-1/2 w-12 h-12 grid place-items-center rounded-full border border-white/20 text-white/60 animate-bounce"><FontAwesomeIcon icon={faArrowDown} /></a>
      </section>

      <div className="bg-brand text-white py-5 overflow-hidden">
        <div className="marquee flex w-max gap-12 whitespace-nowrap h-display text-2xl">
          {Array(2).fill(['PowerPoint', 'Google Slides', 'Excel', 'Power BI', 'Pitch Decks', 'Dashboards']).flat().map((t, i) => <span key={i} className="flex items-center gap-12">{t}<span className="w-2 h-2 rounded-full bg-white" /></span>)}
        </div>
      </div>

      <section id="intro" className="container-x py-28 grid lg:grid-cols-2 gap-16 items-end">
        <Reveal>
          <span className="eyebrow">Since 2020</span>
          <h2 className="h-display text-5xl sm:text-6xl mt-6">Precisely crafted. <span className="text-black/30">Built to convince.</span></h2>
        </Reveal>
        <Reveal delay={0.15}>
          <p className="text-lg text-black/60">What began as a freelance profile in 2020 is now a focused studio trusted worldwide. Every slide, chart and dashboard we make has one job: move your audience to act.</p>
          <Link to="/about" className="btn-light mt-8">Our story <FontAwesomeIcon icon={faArrowRight} /></Link>
        </Reveal>
      </section>

      <section className="container-x grid grid-cols-2 lg:grid-cols-4 border-y border-black/10">
        {stats.map((s, i) => (
          <Reveal key={i} delay={i * 0.1} className={`py-12 px-4 ${i ? 'lg:border-l' : ''} ${i % 2 ? 'border-l' : ''} border-black/10`}>
            <div className="h-display text-5xl sm:text-6xl"><Counter to={s.n} suffix={s.s} /></div>
            <p className="mt-3 text-sm text-black/50">{s.l}</p>
          </Reveal>
        ))}
      </section>

      <section className="container-x py-28">
        <Reveal className="flex flex-wrap items-end justify-between gap-6 mb-14">
          <div><span className="eyebrow">Services</span><h2 className="h-display text-5xl sm:text-6xl mt-6">What we do</h2></div>
          <Link to="/services" className="btn-light">All services <FontAwesomeIcon icon={faArrowRight} /></Link>
        </Reveal>
        <div className="grid md:grid-cols-2 gap-6">
          {services.map((s, i) => (
            <Reveal key={s.slug} delay={i * 0.08}>
              <Link to="/services" className="card group block h-full hover:bg-ink hover:text-white">
                <div className="flex justify-between items-start">
                  <span className="w-14 h-14 grid place-items-center rounded-2xl bg-brand/10 text-brand text-xl group-hover:bg-brand group-hover:text-white transition"><FontAwesomeIcon icon={s.icon} /></span>
                  <span className="text-sm text-black/30 group-hover:text-white/40">0{i + 1}</span>
                </div>
                <h3 className="h-display text-3xl mt-10">{s.title}</h3>
                <p className="mt-3 text-black/55 group-hover:text-white/60">{s.short}</p>
                <span className="inline-flex items-center gap-2 mt-8 text-sm font-semibold text-brand">Learn more <FontAwesomeIcon icon={faArrowRight} className="group-hover:translate-x-1 transition" /></span>
              </Link>
            </Reveal>
          ))}
        </div>
      </section>

      <section className="bg-ink text-white py-28">
        <div className="container-x">
          <Reveal className="flex flex-wrap items-end justify-between gap-6 mb-14">
            <div><span className="eyebrow">Selected work</span><h2 className="h-display text-5xl sm:text-6xl mt-6">Showcase</h2></div>
            <Link to="/portfolio" className="btn border border-white/30 hover:bg-white hover:text-ink">View portfolio <FontAwesomeIcon icon={faArrowRight} /></Link>
          </Reveal>
          <div className="grid md:grid-cols-3 gap-6">
            {work.slice(0, 3).map((w, i) => (
              <Reveal key={i} delay={i * 0.1}><WorkCard w={w} i={i} /></Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="container-x py-28">
        <Reveal><span className="eyebrow">Testimonials</span><h2 className="h-display text-5xl sm:text-6xl mt-6 mb-14">What clients say</h2></Reveal>
        <div className="grid md:grid-cols-3 gap-6">
          {reviews.map((r, i) => (
            <Reveal key={i} delay={i * 0.1}>
              <div className="card h-full flex flex-col">
                <FontAwesomeIcon icon={faQuoteLeft} className="text-3xl text-brand" />
                <p className="mt-6 text-lg flex-1">{r.q}</p>
                <div className="mt-8 flex items-center justify-between">
                  <div><p className="font-semibold">{r.a}</p><p className="text-sm text-black/50">{r.l}</p></div>
                  <div className="text-brand text-xs">{Array(5).fill(0).map((_, k) => <FontAwesomeIcon key={k} icon={faStar} />)}</div>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </section>
      <CTA />
    </>
  )
}

export function WorkCard({ w, i }) {
  const shapes = [
    <g><rect x="40" y="60" width="220" height="130" rx="8" fill="none" stroke="currentColor" opacity=".3" /><rect x="60" y="140" width="30" height="35" fill="#E07000" /><rect x="105" y="115" width="30" height="60" fill="currentColor" opacity=".6" /><rect x="150" y="90" width="30" height="85" fill="#E07000" /><rect x="195" y="75" width="30" height="100" fill="currentColor" opacity=".6" /></g>,
    <g><circle cx="150" cy="125" r="65" fill="none" stroke="currentColor" strokeWidth="22" opacity=".25" /><circle cx="150" cy="125" r="65" fill="none" stroke="#E07000" strokeWidth="22" strokeDasharray="280 400" transform="rotate(-90 150 125)" /></g>,
    <g><polyline points="40,180 90,140 130,155 180,95 260,70" fill="none" stroke="#E07000" strokeWidth="4" /><polyline points="40,190 90,170 130,175 180,140 260,125" fill="none" stroke="currentColor" strokeWidth="2" opacity=".4" /></g>,
  ]
  return (
    <div className="group cursor-pointer">
      <div className="aspect-[4/3] rounded-3xl bg-white/5 border border-white/10 overflow-hidden grid place-items-center group-hover:border-brand transition">
        <svg viewBox="0 0 300 250" className="w-4/5 text-white group-hover:scale-105 transition duration-700">{shapes[i % 3]}</svg>
      </div>
      <div className="mt-5 flex justify-between"><h3 className="font-semibold text-lg">{w.t}</h3><span className="text-sm opacity-50">{w.y}</span></div>
      <p className="text-sm text-brand">{w.c}</p>
    </div>
  )
}
