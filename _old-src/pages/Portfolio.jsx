import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import PageHero from '../components/PageHero'
import CTA from '../components/CTA'
import { WorkCard } from './Home'
import { work } from '../data'

const cats = ['All', 'PowerPoint', 'Google Slides', 'Excel', 'Power BI']

export default function Portfolio() {
  const [f, setF] = useState('All')
  const list = f === 'All' ? work : work.filter(w => w.c === f)
  return (
    <>
      <PageHero eyebrow="Portfolio" title={<>Showcase of selected <span className="text-brand">work.</span></>} />
      <section className="bg-ink text-white pb-28">
        <div className="container-x">
          <div className="flex flex-wrap gap-3 mb-12">
            {cats.map(c => <button key={c} onClick={() => setF(c)} className={`rounded-full px-5 py-2 text-sm border transition ${f === c ? 'bg-brand border-brand' : 'border-white/20 hover:border-white'}`}>{c}</button>)}
          </div>
          <motion.div layout className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8">
            <AnimatePresence>
              {list.map((w, i) => <motion.div key={w.t} layout initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0, scale: 0.9 }}><WorkCard w={w} i={work.indexOf(w)} /></motion.div>)}
            </AnimatePresence>
          </motion.div>
        </div>
      </section>
      <CTA />
    </>
  )
}
