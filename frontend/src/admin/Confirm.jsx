import { useEffect, useRef, useState } from 'react'
import Icon from '../components/Icon'

// One confirmation window for the whole panel: `if (await ask({ title, text, yes })) …`
let show = null
export const ask = q => new Promise(done => show ? show({ ...q, done }) : done(false))

// A message with one button. `run(promise)` shows it when an action fails.
export const tell = (title, text) => ask({ icon: 'close', title, text, yes: 'Close', only: true, safe: true })
// A short confirmation in the corner, for example after saving.
let note = null
export const toast = text => note?.(text)
export const run = p => p.catch(e => { if (e.status !== 401) tell('The change was not saved', e.message) })

export default function Confirm() {
  const [q, setQ] = useState(null), r = useRef(null), [t, setT] = useState(null), tm = useRef(0)
  useEffect(() => { show = n => setQ(old => { old?.done(false); return n }); return () => { show = null } }, [])
  useEffect(() => { note = text => { clearTimeout(tm.current); setT({ text, k: Date.now() }); tm.current = setTimeout(() => setT(null), 3200) }; return () => { note = null; clearTimeout(tm.current) } }, [])
  const tst = t && <div key={t.k} className="toast" role="status"><Icon n="check" s={18} />{t.text}</div>
  useEffect(() => { if (q && !r.current.open) r.current.showModal() }, [q])
  if (!q) return tst
  const end = v => { q.done(v); setQ(null) }
  return (<>{tst}
    <dialog ref={r} className="ask" role="alertdialog" aria-labelledby="ask-t" aria-describedby="ask-d" onCancel={e => { e.preventDefault(); end(false) }} onClick={e => e.target === r.current && end(false)}>
      <div>
        <span className={`tile ${q.safe ? '' : 'red'}`}><Icon n={q.icon || 'trash'} s={26} /></span>
        <h2 id="ask-t">{q.title}</h2><p id="ask-d">{q.text}</p>
        <footer>{!q.only && <button className="btn line" autoFocus onClick={() => end(false)}>{q.no || 'Cancel'}</button>}<button className={`btn ${q.safe ? 'amber' : 'danger'}`} onClick={() => end(true)}>{q.yes || 'Delete'}</button></footer>
      </div>
    </dialog></>
  )
}
