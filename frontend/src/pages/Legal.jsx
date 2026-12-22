import { PageHero, Btn } from '../components/ui'
import { useContent } from '../content/content'
import { fill } from '../components/Convert'
import { parse } from '../content/md'
import Rich from '../components/Rich'

export default function Legal({ k }) {
  const { legal } = useContent(), b = parse(legal[k]), d = new Date(legal.updated + 'T12:00:00')
  const go = (e, id) => { e.preventDefault(); const el = document.getElementById(id); window.__lenis ? window.__lenis.scrollTo(el, { offset: -110 }) : el.scrollIntoView() }
  return (
    <><PageHero title={legal[k + 'Title']} hot={legal[k + 'Hot']} text={isNaN(d) ? '' : fill(legal.updatedLabel, { date: d.toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric' }) })} />
      <div className="wrap legal">
        <nav aria-label={legal.toc}>{b.filter(x => x.k === 'h2').map(x => <a key={x.id} href={'#' + x.id} onClick={e => go(e, x.id)}>{x.t}</a>)}</nav>
        <article><Rich blocks={b} className="lg" /></article>
      </div></>
  )
}

export const NotFound = () => { const { labels: t } = useContent(); return <section className="wrap lost"><h1>{t.lost}</h1><p>{t.lostText}</p><div className="row"><Btn to="/" kind="amber">{t.lostHome}</Btn><Btn to="/services" kind="line">{t.lostServices}</Btn></div></section> }
