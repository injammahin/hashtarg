import { Fragment, useEffect, useMemo, useRef, useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import { motion, AnimatePresence, useScroll } from 'framer-motion'
import Icon from '../components/Icon'
import Ribbons from '../components/Ribbons'
import { Rise, Reveal, Btn } from '../components/ui'
import { CTA, Inline, fill } from '../components/Convert'
import { useContent, src, small, fullPosts, loadPost } from '../content/content'
import { parse, inline, slugOf, minutes, month, faqs, SITE } from '../content/md'
import Art from './Art'
import { topicsFor, workFor } from '../content/seo'
import './blog.css'

const ease = [.16, 1, .3, 1]
const to = p => `/blog/${slugOf(p)}`
const Cover = ({ p, eager }) => <span className="cov">{p.img ? <img src={src(p.img)} srcSet={/^\/(photos|work)\//.test(p.img) ? `${small(p.img)} 700w, ${src(p.img)} 1400w` : undefined} sizes={eager ? '(max-width: 1320px) 94vw, 1224px' : '(max-width: 640px) 92vw, (max-width: 960px) 46vw, 400px'} alt={p.alt || ''} loading={eager ? 'eager' : 'lazy'} decoding="async" /> : <Art k={p.art} seed={p.t} />}</span>
const Meta = ({ p, date }) => <span className="bmeta"><b>{p.c}</b>{date && <time dateTime={p.d}>{month(p.d)}</time>}<span>{fill(useContent().blogPage.minutes, { n: minutes(p) })}</span></span>

export function Blog() {
  const { posts, pages, blogPage: t } = useContent(), [f, setF] = useState('All'), [q, setQ] = useState('')
  const topics = ['All', ...new Set(posts.map(p => p.c))], find = q.trim().toLowerCase()
  const hits = posts.filter(p => (f === 'All' || p.c === f) && [p.t, p.s, p.c, p.body].join(' ').toLowerCase().includes(find))
  const all = f === 'All' && !find, top = all && posts[0], list = top ? hits.slice(1) : hits
  return (
    <div className="blog">
      <section className="mast"><Ribbons /><div className="wrap">
        <Rise as="h1" text={pages.blog} hot={pages.blogHot} />
        <Reveal delay={.2} className="mside"><p className="lead">{pages.blogText}</p>
          <label className="find"><Icon n="search" s={20} /><input type="search" placeholder={t.search} aria-label={t.search} value={q} onChange={e => setQ(e.target.value)} /></label></Reveal>
      </div></section>
      <div className="wrap">
        {top && <Reveal><Link to={to(top)} className="lead-post"><Cover p={top} eager /><div><Meta p={top} date /><h2>{top.t}</h2><p>{top.s}</p><span className="more">{t.read} <Icon n="arrow" s={17} /></span></div></Link></Reveal>}
        <div className="topics" role="group" aria-label={t.topics}>{topics.map(c => <button key={c} aria-pressed={f === c} onClick={() => setF(c)}>{c === 'All' ? t.all : c}<sup>{c === 'All' ? posts.length : posts.filter(p => p.c === c).length}</sup>{f === c && <motion.i layoutId="topic" transition={{ duration: .45, ease }} />}</button>)}</div>
        <div className="mosaic" key={f}>{list.map((p, k) => <motion.div key={slugOf(p)} initial={{ opacity: 0, y: 36 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: '0px 0px -6% 0px' }} transition={{ duration: .7, delay: k % 3 * .07, ease }}>
          <Link to={to(p)} className="bpost"><Cover p={p} /><Meta p={p} /><h2>{p.t}</h2><p>{p.s}</p></Link></motion.div>)}</div>
        {!hits.length && <p className="nohit" role="status">{fill(t.noHits, { q })} <button onClick={() => { setQ(''); setF('All') }}>{t.showAll}</button></p>}
      </div>
      <CTA />
    </div>
  )
}

const Txt = ({ t }) => inline(t).map((x, i) => x.k === 'a' ? (x.h.startsWith('/') ? <Link key={i} to={x.h}>{x.t}</Link> : <a key={i} href={x.h} target="_blank" rel="noreferrer">{x.t}</a>) : x.k === 'b' ? <b key={i}>{x.t}</b> : x.k === 'i' ? <em key={i}>{x.t}</em> : x.t)
function Bars({ b }) {
  const max = Math.max(...b.l.map(x => x.v))
  return <figure className="fbars"><figcaption>{b.t}</figcaption>{b.l.map((x, i) => <div key={x.n} className={x.hot ? 'hot' : ''}><span>{x.n}</span><i><motion.u initial={{ scaleX: 0 }} whileInView={{ scaleX: 1 }} viewport={{ once: true, amount: .6 }} transition={{ duration: 1.1, delay: i * .08, ease }} style={{ width: x.v / max * 100 + '%' }} /></i><b>{x.v}</b></div>)}</figure>
}
const Block = ({ b }) => ({
  h2: () => <h2 id={b.id}><Txt t={b.t} /></h2>, h3: () => <h3><Txt t={b.t} /></h3>, p: () => <p><Txt t={b.t} /></p>,
  note: () => <blockquote><Txt t={b.t} /></blockquote>,
  ul: () => <ul>{b.l.map((x, i) => <li key={i}><Txt t={x} /></li>)}</ul>, ol: () => <ol>{b.l.map((x, i) => <li key={i}><Txt t={x} /></li>)}</ol>,
  table: () => <div className="tscroll" tabIndex={0} role="region" aria-label="Comparison table"><table><thead><tr>{b.rows[0].map((c, i) => <th key={i} scope="col"><Txt t={c} /></th>)}</tr></thead><tbody>{b.rows.slice(1).map((r, i) => <tr key={i}>{r.map((c, j) => j ? <td key={j}><Txt t={c} /></td> : <th key={j} scope="row"><Txt t={c} /></th>)}</tr>)}</tbody></table></div>,
  bars: () => <Bars b={b} />,
  pair: () => <div className="pair">{b.l.map((x, i) => <div key={i} className={i ? 'yes' : 'no'}><span><Icon n={i ? 'check' : 'close'} s={16} />{x.h}</span><p><Txt t={x.t} /></p></div>)}</div>,
  image: () => <figure className="fimg"><img src={src(b.src)} alt={b.cap || ''} loading="lazy" decoding="async" />{b.cap && <figcaption>{b.cap}</figcaption>}</figure>,
})[b.k]()

function Toc({ heads }) {
  const [on, set] = useState(heads[0]?.id)
  useEffect(() => {
    const io = new IntersectionObserver(es => es.forEach(e => e.isIntersecting && set(e.target.id)), { rootMargin: '-15% 0px -70% 0px' })
    heads.forEach(h => { const e = document.getElementById(h.id); e && io.observe(e) })
    return () => io.disconnect()
  }, [heads])
  const go = (e, id) => { e.preventDefault(); const el = document.getElementById(id); window.__lenis ? window.__lenis.scrollTo(el, { offset: -110 }) : el.scrollIntoView(); history.replaceState(history.state, '', '#' + id) }
  const { blogPage: t } = useContent()
  return <nav className="toc" aria-label={t.toc}><b>{t.toc}</b>{heads.map(h => <a key={h.id} href={'#' + h.id} aria-current={on === h.id ? 'true' : undefined} onClick={e => go(e, h.id)}>{h.t}</a>)}</nav>
}

function Share({ p }) {
  const [ok, set] = useState(false), { blogPage: t } = useContent(), u = encodeURIComponent(`${SITE}/blog/${slugOf(p)}/`)
  const copy = async () => { try { await navigator.clipboard.writeText(decodeURIComponent(u)); set(true); setTimeout(() => set(false), 2000) } catch { /* clipboard not available */ } }
  return <div className="share"><button onClick={copy}>{ok ? t.copied : t.copy}</button><a href={`https://www.linkedin.com/sharing/share-offsite/?url=${u}`} target="_blank" rel="noreferrer">LinkedIn</a><a href={`https://x.com/intent/post?url=${u}&text=${encodeURIComponent(p.t)}`} target="_blank" rel="noreferrer">X</a></div>
}

export function Post() {
  const { slug } = useParams(), { posts, blogPage: t } = useContent(), p = posts.find(x => slugOf(x) === slug)
  useEffect(() => { if (p && !p.body) loadPost(slugOf(p)).catch(() => fullPosts()) }, [p]) // the server's copy, or the original text when it cannot be reached
  return p ? <Article key={slug} p={p} /> : <section className="wrap sec nopost"><h1>{t.missing}</h1><p>{t.missingText}</p><Btn to="/blog" kind="amber">{t.missingBtn}</Btn></section>
}

// Two portfolio projects inside the article, linking to the service that delivers this kind of work.
const Showcase = ({ s, shots, t, say }) => (
  <figure className="pshow">
    <div>{shots.map(w => <Link key={w.img + w.t} to={s.path}><img src={src(w.img)} srcSet={small(w.img) !== src(w.img) ? `${small(w.img)} 720w, ${src(w.img)} 1300w` : undefined} sizes="(max-width: 760px) 92vw, 380px" width="1300" height="1040" alt={`${w.t}, ${w.d}`} loading="lazy" decoding="async" /><span><b>{w.t}</b><small>{w.d}</small></span></Link>)}</div>
    <figcaption><span><small>{t.showcase}</small>{say(t.showcaseText)}</span><Link to={s.path}>{say(t.showcaseBtn)} <Icon n="arrow" s={16} /></Link></figcaption>
  </figure>
)

function Article({ p }) {
  const c = useContent(), { posts, services, site, labels, blogPage: t } = c, body = useRef(null), { scrollYProgress } = useScroll({ target: body, offset: ['start 30%', 'end 70%'] })
  const blocks = useMemo(() => parse(p.body), [p.body]), heads = useMemo(() => blocks.filter(b => b.k === 'h2'), [blocks]), fq = faqs(p)
  const mid = blocks.indexOf(heads[Math.min(3, heads.length - 1)]) // the invitation sits before the fourth section
  const tops = topicsFor(p, c), s = tops[0] || services[0] // the most specific service page for this article
  const shots = workFor(s, c.work).slice(0, 2), show = blocks.indexOf(heads[Math.min(1, heads.length - 1)]) // portfolio examples before the second section
  const say = x => x.replaceAll('{service}', s.label || s.cat)
  const rest = [...posts.filter(x => x !== p && x.c === p.c), ...posts.filter(x => x !== p && x.c !== p.c)].slice(0, 3)
  return (
    <div className="blog">
      <motion.i className="readbar" style={{ scaleX: scrollYProgress }} aria-hidden="true" />
      <header className="phead"><Ribbons /><div className="wrap">
        <nav aria-label={labels.crumb}><Link to="/">{t.home}</Link><span aria-hidden="true">/</span><Link to="/blog">{t.blog}</Link></nav>
        <Rise as="h1" text={p.t} />
        <Reveal delay={.2} className="psum"><p className="lead">{p.s}</p><Meta p={p} date /></Reveal>
      </div></header>
      <div className="wrap"><Reveal className="pcov"><Cover p={p} eager /></Reveal>
        <div className="pgrid" ref={body}>
          <div className="pl"><Toc heads={heads} /></div>
          <article className="prose">
            {p.key?.length > 0 && <section className="keyp"><h2>{t.key}</h2><ul>{p.key.map(x => <li key={x}><Icon n="check" s={18} />{x}</li>)}</ul></section>}
            {blocks.map((b, i) => <Fragment key={i}>{i === mid && <Inline s={s} />}{i === show && i !== mid && shots.length > 0 && <Showcase s={s} shots={shots} t={t} say={say} />}<Block b={b} /></Fragment>)}
            {fq.length > 0 && <section className="faq"><h2>{t.faq}</h2>{fq.map(x => <details key={x.q}><summary>{x.q}<Icon n="plus" s={18} /></summary><p>{x.a}</p></details>)}</section>}
            {tops.length > 0 && <section className="tops"><h2>{t.tops}</h2><p>{t.topsText}</p><div>{tops.map((x, k) => <Link key={x.path} to={x.path}><span className="tile"><Icon n={x.icon} s={22} /></span><span><small>{x.sub ? x.parent.cat : x.cat}</small><b>{x.sub ? x.title : x.heading || x.title}</b></span><Icon n="arrow" s={18} /></Link>)}</div></section>}
            <footer><span>{t.byline}</span><Share p={p} /></footer>
          </article>
          <div className="pr"><div className="offer"><span className="tile big"><Icon n={s.icon} s={34} /></span><h2>{s.title}</h2><p>{s.text}</p><Btn to={`/get-a-quote?service=${encodeURIComponent(s.cat)}`} kind="amber">{site.quote}</Btn><Link className="more" to={s.path}>{t.service}</Link></div></div>
        </div>
      </div>
      <section className="tint"><div className="wrap sec"><div className="head"><Rise text={t.more} /><Btn to="/blog" kind="line">{t.allBtn}</Btn></div>
        <div className="next">{rest.map(x => <Link key={slugOf(x)} to={to(x)}><Cover p={x} /><span><Meta p={x} /><b>{x.t}</b></span><Icon n="arrow" /></Link>)}</div></div></section>
      <CTA service={s.cat} />
    </div>
  )
}
