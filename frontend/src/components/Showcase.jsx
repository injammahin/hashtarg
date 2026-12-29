import { useState } from 'react'
import { Compare } from './ui'
import Icon from './Icon'
import { useContent, src, small } from '../content/content'

// Featured projects: a large before and after comparison of the chosen project, with the list of projects beside it.
export default function Showcase({ list, open }) {
  const [on, set] = useState(0), { labels: t } = useContent(), w = list[on] || list[0]
  if (!w) return null
  return (
    <div className="show">
      <div className="show-view">
        {w.before ? <Compare key={w.img} w={w} /> : <button type="button" className="show-pic" onClick={() => open(on)}><img src={src(w.img)} srcSet={`${small(w.img)} 720w, ${src(w.img)} 1000w`} sizes="(max-width: 760px) 92vw, 760px" width="1000" height="800" alt={`${w.t}, ${w.d}`} loading="lazy" decoding="async" /></button>}
        <div className="show-foot">
          <span>{w.before && <><Icon n="drag" s={18} />{t.dragHint}</>}</span>
          <button type="button" onClick={() => open(on)}>{t.fullView}<Icon n="arrow" s={18} /></button>
        </div>
      </div>
      <ol className="show-list">{list.map((x, i) => (
        <li key={x.img + x.t}><button type="button" className={i === on ? 'on' : ''} aria-pressed={i === on} onClick={() => set(i)}>
          <em>{String(i + 1).padStart(2, '0')}</em><span><b>{x.t}</b><small>{x.d}</small></span><i>{x.c}</i>
        </button></li>
      ))}</ol>
    </div>
  )
}
