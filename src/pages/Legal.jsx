import { Link } from 'react-router-dom'
import { PageHero, Btn } from '../components/ui'
import { useContent } from '../content/content'
import { parse, inline } from '../content/md'

const T = ({ t }) => inline(t).map((x, i) => x.k === 'a' ? (x.h.startsWith('/') ? <Link key={i} to={x.h}>{x.t}</Link> : <a key={i} href={x.h}>{x.t}</a>) : x.k === 'b' ? <b key={i}>{x.t}</b> : x.t)

export default function Legal({ k, title, hot }) {
  const { legal } = useContent(), b = parse(legal[k]), d = new Date(legal.updated + 'T12:00:00')
  const go = (e, id) => { e.preventDefault(); const el = document.getElementById(id); window.__lenis ? window.__lenis.scrollTo(el, { offset: -110 }) : el.scrollIntoView() }
  return (
    <><PageHero title={title} hot={hot} text={isNaN(d) ? '' : `Last updated: ${d.toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric' })}`} />
      <div className="wrap legal">
        <nav aria-label="On this page">{b.filter(x => x.k === 'h2').map(x => <a key={x.id} href={'#' + x.id} onClick={e => go(e, x.id)}>{x.t}</a>)}</nav>
        <article>{b.map((x, i) => x.k === 'h2' ? <h2 key={i} id={x.id}>{x.t}</h2> : x.k === 'ul' ? <ul key={i}>{x.l.map(l => <li key={l}><T t={l} /></li>)}</ul> : x.t ? <p key={i}><T t={x.t} /></p> : null)}</article>
      </div></>
  )
}

export const NotFound = () => <section className="wrap lost"><h1>Page not found</h1><p>The page may have been moved or renamed.</p><div className="row"><Btn to="/" kind="amber">Go to the home page</Btn><Btn to="/services" kind="line">View our services</Btn></div></section>
