import { motion } from 'framer-motion'
export default function PageHero({ eyebrow, title, text }) {
  return (
    <section className="relative overflow-hidden bg-ink text-white pt-40 pb-24 grain">
      <div className="absolute -right-32 -top-32 w-[28rem] h-[28rem] rounded-full bg-brand/20 blur-3xl" />
      <div className="container-x relative">
        <motion.span initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="eyebrow">{eyebrow}</motion.span>
        <motion.h1 initial={{ opacity: 0, y: 60 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
          className="h-display text-5xl sm:text-7xl lg:text-8xl mt-6 max-w-5xl">{title}</motion.h1>
        {text && <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.4 }} className="mt-8 max-w-xl text-white/60 text-lg">{text}</motion.p>}
      </div>
    </section>
  )
}
