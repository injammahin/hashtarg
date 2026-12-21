import PageHero from '../components/PageHero'
import Reveal from '../components/Reveal'
import { posts } from '../data'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { faArrowRight } from '@fortawesome/free-solid-svg-icons'

export default function Blog() {
  return (
    <>
      <PageHero eyebrow="Blog" title={<>The studio <span className="text-brand">journal.</span></>} text="Ideas on presentations, data storytelling and design." />
      <section className="container-x py-24 grid md:grid-cols-2 lg:grid-cols-3 gap-6">
        {posts.map((p, i) => (
          <Reveal key={p.t} delay={(i % 3) * 0.1}>
            <article className="card group h-full flex flex-col cursor-pointer">
              <div className="aspect-video rounded-2xl bg-neutral-100 group-hover:bg-ink transition duration-500 grid place-items-center mb-6">
                <span className="h-display text-5xl text-black/10 group-hover:text-brand transition">#{String(i + 1).padStart(2, '0')}</span>
              </div>
              <div className="flex gap-3 text-xs text-black/50"><span className="text-brand font-semibold uppercase tracking-widest">{p.c}</span>·<span>{p.d}</span>·<span>{p.r}</span></div>
              <h3 className="h-display text-2xl mt-3 flex-1">{p.t}</h3>
              <span className="mt-6 text-sm font-semibold inline-flex items-center gap-2 group-hover:text-brand">Read article <FontAwesomeIcon icon={faArrowRight} /></span>
            </article>
          </Reveal>
        ))}
      </section>
    </>
  )
}
