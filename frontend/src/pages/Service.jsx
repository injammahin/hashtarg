import { Link, NavLink } from 'react-router-dom'
import { motion } from 'framer-motion'
import Icon from '../components/Icon'
import Ribbons from '../components/Ribbons'
import { Btn, Reveal, Rise, Counter } from '../components/ui'
import { CTA, Faq } from '../components/Convert'
import { useContent, src, small } from '../content/content'
import { slugOf } from '../content/md'
import Rich from '../components/Rich'
import { Process, say, AiNote } from './Home'
import './service.css'

const ease = [.16, 1, .3, 1]
const up = { initial: { opacity: 0, y: 28 }, whileInView: { opacity: 1, y: 0 }, viewport: { once: true, margin: '0px 0px -8% 0px' } }
const Card = ({ k = 0, className = '', children }) => <motion.div className={`sv-box ${className}`} {...up} transition={{ duration: .7, delay: k * .07, ease }}>{children}</motion.div>
const Pic = ({ img, alt, eager }) => <img src={src(img)} srcSet={small(img) !== src(img) ? `${small(img)} 720w, ${src(img)} 1300w` : undefined} sizes="(max-width: 960px) 92vw, 640px" width="1300" height="1040" alt={alt} loading={eager ? 'eager' : 'lazy'} decoding="async" />

// A service page: what it is, what it is for, what is included, where it is used, how we work, proof and questions.
function Page({ s }) {
  const { services: all, work, site, posts, stats, hero, cta, labels, reviews, servicePage: t } = useContent()
  const services = all.filter(o => !!o.own === !!s.own) // a page links only to services of the same kind
  const mine = work.filter(w => w.c === s.cat), n = mine.length, q = encodeURIComponent(s.cat)
  const reads = [...posts.filter(x => x.svc === s.cat), ...(s.own ? [] : posts.filter(x => x.svc !== s.cat && !all.find(o => o.cat === x.svc)?.own))].slice(0, 3)
  const pic = s.cover || mine[0]?.img, others = services.filter(o => o !== s), quote = `/get-a-quote?service=${q}`
  // Reviews about this service first, then general reviews that suit its kind of work (presentations or data), three in all.
  const deck = /deck|point|slide/i.test(s.cat), fits = r => !r.svc && /present|slide|powerpoint|deck/i.test(r.q) === deck
  const said = [...reviews.filter(r => r.svc === s.cat), ...reviews.filter(fits)].filter(r => r.q.length > 60).slice(0, 3)
  return (
    <>
      <section className="sv-top"><Ribbons /><div className="wrap">
        <div>
          <nav className="sv-crumb" aria-label={labels.crumb}><Link to="/services">{site.navServices}</Link><Icon n="arrow" s={13} />{s.cat}</nav>
          <Rise as="h1" text={s.heading || s.title} hot={(s.heading || s.title).includes(s.cat) ? s.cat : (s.heading || s.title).split(' ').pop()} />
          <Reveal delay={.15}><p className="lead">{s.text}</p><div className="row"><Btn to={quote} kind="amber">{site.quote}</Btn><Btn to={`/book?service=${q}`} kind="line" icon="call">{site.book}</Btn></div>
            {hero.rating && <p className="sv-rate"><span aria-hidden="true">★★★★★</span><b>{hero.rating}</b> {hero.t1}</p>}</Reveal>
        </div>
        <motion.div className="sv-sheet" initial={{ opacity: 0, y: 40 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: .9, delay: .2, ease }}>
          <header><span className="tile"><Icon n={s.icon} s={26} /></span><div><small>{s.cat}</small><h2>{t.included}</h2></div></header>
          <ol>{s.points.map((x, k) => <li key={x}><span>{String(k + 1).padStart(2, '0')}</span>{x}</li>)}</ol>
          {cta.points?.length > 0 && <footer>{cta.points.slice(0, 2).map(x => <span key={x}><Icon n="check" s={16} />{x}</span>)}</footer>}
        </motion.div>
      </div></section>

      {services.length > 1 && <nav className="sv-tabs wrap" aria-label={site.navServices}>{services.map(o => <NavLink key={o.path} to={o.path}><Icon n={o.icon} s={20} />{o.cat}</NavLink>)}</nav>}

      <section className="wrap sec tight sv-about">
        {pic && <motion.figure {...up} transition={{ duration: .9, ease }}><Pic img={pic} alt={`${s.title} by Hashtarg`} /><figcaption><Icon n={s.icon} s={20} />{s.cat}</figcaption></motion.figure>}
        <div>
          <Reveal><span className="wp-tag">{t.aboutTag}</span></Reveal>
          <Rise text={say(t.about, s)} />
          <Reveal delay={.1}><Rich text={s.about || s.text} />
            <ul className="sv-fit">{s.fit.map(f => <li key={f}>{f}</li>)}</ul>
            <Btn to={quote} kind="ink">{t.aboutBtn}</Btn></Reveal>
        </div>
      </section>

      {s.deliver?.length > 0 && <section className="wrap sec tight sv-offer">
        <div>
          <Reveal><span className="wp-tag">{t.deliverTag}</span></Reveal>
          <Rise text={say(t.deliver, s)} />
          <ul className="sv-deliver">{s.deliver.map((x, k) => <motion.li key={x} {...up} transition={{ duration: .6, delay: k * .05, ease }}><Icon n="check" s={18} />{x}</motion.li>)}</ul>
        </div>
        <motion.aside className="sv-price" {...up} transition={{ duration: .8, ease }}>
          {s.price && <div><small>{t.price}</small><b>{s.price}</b></div>}
          {s.time && <div><small>{t.time}</small><p><Icon n="clock" s={18} />{s.time}</p></div>}
          <p className="sv-note">{s.price ? t.priceNote : t.quoteText}</p>
          <Btn to={quote} kind="amber">{site.quote}</Btn>
        </motion.aside>
      </section>}

      {stats.length > 0 && <section className="wrap sv-facts" aria-label={t.facts}>{stats.map((x, k) => <Card key={x.l} k={k}><span className="tile"><Icon n={x.icon} s={22} /></span><b><Counter n={+x.n} s={x.s} delay={k * .1} /></b><small>{x.l}</small></Card>)}</section>}

      <section className="wrap sec tight">
        <div className="head"><Rise text={t.apps} /><Reveal delay={.1}><p>{t.appsText}</p></Reveal></div>
        <div className="sv-apps">{s.fit.map((f, k) => <Card key={f} k={k}><Link to={quote}><i aria-hidden="true">{String(k + 1).padStart(2, '0')}</i><b>{f}</b><span className="more">{site.quote} <Icon n="arrow" s={17} /></span></Link></Card>)}</div>
      </section>

      {s.own && <section className="wrap sv-ai"><AiNote /></section>}
      <section className="sv-band"><div className="wrap sec tight"><Process list={s.steps} /></div></section>

      {n > 0 && <section className="wrap sec tight sv-show">
        <div className="head"><Rise text={say(t.work, s)} /><Reveal delay={.1}><p>{t.caseStudies}</p><Btn to={`/portfolio?c=${q}`} kind="line">{t.workBtn}</Btn></Reveal></div>
        <div className="sv-shots">{mine.slice(0, 4).map((w, k) => <motion.figure key={w.img + w.t} {...up} transition={{ duration: .8, delay: k * .1, ease }}><Link to={`/portfolio?c=${q}`}><Pic img={w.img} alt={`${w.t}, ${w.d}, made in ${w.c}`} /><figcaption><b>{w.t}</b><small>{w.d}</small></figcaption></Link></motion.figure>)}</div>
      </section>}

      {said.length > 0 && <section className="wrap sec tight"><div className="head"><Rise text={t.reviews} />{hero.rating && <Reveal delay={.1}><p className="sv-rate"><span aria-hidden="true">★★★★★</span><b>{hero.rating}</b> {hero.t1}</p></Reveal>}</div>
        <div className="sv-said">{said.map((r, k) => <Card key={r.a} k={k}><span className="sv-stars" aria-label={`${r.r} / 5`}>{'★'.repeat(r.r)}</span><blockquote>{r.q}</blockquote><footer><b>{r.a}</b>{r.l && <small>{r.l}</small>}</footer></Card>)}</div></section>}

      <Faq list={s.faq} />

      {others.length > 0 && <section className="wrap sec tight"><div className="head"><Rise text={t.others} /></div>
        <div className="sv-others">{others.map((o, k) => <Card key={o.path} k={k}><Link to={o.path}><span className="tile"><Icon n={o.icon} s={24} /></span><span><b>{o.heading || o.title}</b><small>{o.text}</small></span><span className="more">{say(t.explore, o)} <Icon n="arrow" s={17} /></span></Link></Card>)}</div></section>}

      {reads.length > 0 && <section className="wrap sec tight"><div className="head"><Rise text={t.related} /><Reveal delay={.1}><Btn to="/blog" kind="line">{t.relatedBtn}</Btn></Reveal></div>
        <div className="sv-reads">{reads.map((x, k) => <Card key={slugOf(x)} k={k}><Link to={`/blog/${slugOf(x)}`}><small>{x.c}</small><b>{x.t}</b><p>{x.s}</p></Link></Card>)}</div></section>}

      <CTA service={s.cat} />
    </>
  )
}

export default function Service({ path }) {
  const s = useContent().services.find(x => x.path === path)
  return s ? <Page key={path} s={s} /> : null
}
