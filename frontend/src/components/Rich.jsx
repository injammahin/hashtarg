import { Link } from 'react-router-dom'
import { parse, inline } from '../content/md'
import { src } from '../content/content'
import './rich.css'

// Formatted text written in the admin editor (the format in content/md.js), for pages other than the blog article.
export const Txt = ({ t }) => inline(t).map((x, i) => x.k === 'a' ? (x.h.startsWith('/') ? <Link key={i} to={x.h}>{x.t}</Link> : <a key={i} href={x.h} {...(/^https?:/.test(x.h) ? { target: '_blank', rel: 'noreferrer' } : {})}>{x.t}</a>) : x.k === 'b' ? <b key={i}>{x.t}</b> : x.k === 'i' ? <em key={i}>{x.t}</em> : x.t)

const one = (b, i) => ({
  h2: () => <h2 key={i} id={b.id}><Txt t={b.t} /></h2>, h3: () => <h3 key={i}><Txt t={b.t} /></h3>, p: () => <p key={i}><Txt t={b.t} /></p>,
  note: () => <blockquote key={i}><Txt t={b.t} /></blockquote>,
  ul: () => <ul key={i}>{b.l.map((x, n) => <li key={n}><Txt t={x} /></li>)}</ul>, ol: () => <ol key={i}>{b.l.map((x, n) => <li key={n}><Txt t={x} /></li>)}</ol>,
  table: () => <div key={i} className="rx-table" tabIndex={0} role="region" aria-label="Table"><table><thead><tr>{b.rows[0].map((c, n) => <th key={n} scope="col"><Txt t={c} /></th>)}</tr></thead><tbody>{b.rows.slice(1).map((r, n) => <tr key={n}>{r.map((c, m) => <td key={m}><Txt t={c} /></td>)}</tr>)}</tbody></table></div>,
  bars: () => { const max = Math.max(...b.l.map(x => x.v), 1); return <figure key={i} className="rx-bars"><figcaption>{b.t}</figcaption>{b.l.map(x => <div key={x.n} className={x.hot ? 'hot' : ''}><span>{x.n}</span><i><u style={{ width: x.v / max * 100 + '%' }} /></i><b>{x.v}</b></div>)}</figure> },
  pair: () => <div key={i} className="rx-pair">{b.l.map((x, n) => <div key={n} className={n ? 'yes' : 'no'}><b>{x.h}</b><p><Txt t={x.t} /></p></div>)}</div>,
  image: () => <figure key={i} className="rx-img"><img src={src(b.src)} alt={b.cap || ''} loading="lazy" decoding="async" />{b.cap && <figcaption>{b.cap}</figcaption>}</figure>,
})[b.k]?.() ?? null

// Give text, or blocks already parsed. limit shows only the first blocks (for example on the home page).
export default function Rich({ text, blocks, limit, className = '' }) {
  const b = blocks || parse(text)
  return <div className={`rich ${className}`}>{(limit ? b.slice(0, limit) : b).map(one)}</div>
}
