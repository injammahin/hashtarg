import { useEffect, useRef, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import Icon from '../components/Icon'
import { ask } from './Confirm'
import { useContent, saveSection, resetSection, isEdited, exportAll, importAll, src } from '../content/content'

/* What can be edited. Field: [key, label, type, help]. Types: text (default), area, num, lines, image, cat, stars. */
const head = (k, l) => [[k, `${l}: heading`], [k + 'Hot', `${l}: highlighted words`, , 'Must match words in the heading exactly.'], [k + 'Text', `${l}: introduction`, 'area']]
const HOT = ['hot', 'Highlighted words', , 'Shown in amber. Must match words in the heading exactly.']
const VIEWS = {
  home: [
    ['hero', 'Opening section', '/', [['title', 'Heading'], HOT, ['before', 'Text before the changing service name'], ['after', 'Text after it'], ['second', 'Second button'], ['rating', 'Rating'], ['t1', 'Rating text'], ['t2', 'Second fact'], ['t3', 'Third fact']]],
    ['home', 'Section headings', '/', [['services', 'Services heading'], ['servicesText', 'Services introduction', 'area'], ['compare', 'Raw data heading'], ['compareText', 'Raw data text', 'area'], ['flow', 'Raw data stages', 'lines', 'Three lines, in the form: Title: description'], ['work', 'Projects heading'], ['story', 'Process heading']]],
    ['cta', 'Closing invitation', '/', [['title', 'Heading'], HOT, ['text', 'Text', 'area']]]],
  services: [['services', 'Services', '/services', { item: 'service', fixed: true, name: s => s.title, sub: s => s.cat, pic: 'cover', fields: [['title', 'Service name'], ['word', 'Short name in the opening section'], ['text', 'Description', 'area'], ['points', 'What is included', 'lines', 'One item per line.'], ['fit', 'Typical applications', 'lines', 'One item per line.'], ['cover', 'Image', 'image'], ['faq', 'Frequently asked questions', 'lines', 'One per line, in the form: Question? | Answer'], ['seoT', 'Search title', , 'About 60 characters. Include the words clients search for.'], ['seoD', 'Search description', 'area', 'About 155 characters.']] }]],
  portfolio: [['work', 'Projects', '/portfolio', { item: 'project', name: s => s.t, sub: s => s.c, pic: 'img', blank: { img: '', t: '', d: '', c: 'PowerPoint' }, note: 'The first six projects are featured on the home page. Use the arrows to change the order.', fields: [['t', 'Client or project name'], ['d', 'Short description'], ['c', 'Category', 'cat'], ['img', 'Image', 'image', 'Any size. It is cropped to 5:4 and compressed automatically.']] }]],
  blog: [
    ['posts', 'Articles', '/blog', { item: 'article', name: s => s.t, sub: s => s.c, blank: { slug: '', t: '', c: 'Presentations', d: new Date().toISOString().slice(0, 10), art: '', svc: 'PowerPoint', img: '', s: '', key: [], body: '', faq: [] }, note: 'The first article is the lead story. Use the arrows to change the order.', fields: [['t', 'Title'], ['slug', 'Web address', , 'Lowercase words with hyphens. Do not change it after publication. Leave empty to use the title.'], ['c', 'Topic'], ['d', 'Date', 'date'], ['svc', 'Related service', 'cat'], ['s', 'Summary', 'area', 'Shown on the blog page and in search results. Keep it below 160 characters.'], ['key', 'Key points', 'lines', 'One per line.'], ['body', 'Article', 'long', 'Leave an empty line between blocks. ## heading, - list item, 1. numbered item, > highlighted note, **bold**, [link text](/page). Chart: ::bars Title | Label 40 | Label 90*   Comparison: ::pair Avoid: text | Prefer: text   Image: ::image address | caption'], ['faq', 'Frequently asked questions', 'lines', 'One per line, in the form: Question? | Answer'], ['img', 'Cover image', 'image', 'Optional. Cover artwork is drawn automatically while this is empty.']] }]],
  reviews: [
    ['reviews', 'Client reviews', '/', { item: 'review', name: s => s.a, sub: s => s.l, blank: { q: '', r: 5, a: '', l: '', img: '' }, note: 'With six or more reviews, the moving rows show each full review. Publish only genuine client feedback.', fields: [['a', 'Client name'], ['l', 'Country'], ['r', 'Stars', 'stars'], ['q', 'Review', 'area'], ['img', 'Client photo', 'image', 'Optional. A neutral placeholder portrait is shown while this is empty.']] }],
    ['home', 'Rating summary', '/', [['reviews', 'Section heading'], ['score', 'Average rating'], ['scoreText', 'Text below the rating', 'area']]]],
  about: [
    ['about', 'About page', '/about', [['title', 'Heading'], HOT, ['text', 'Introduction', 'area'], ['heading', 'Story heading'], ['body', 'Story', 'long', 'Leave an empty line between paragraphs.'], ['owner', 'Founder portrait', 'image'], ['ownerName', 'Founder name', , 'Shown with the portrait on the home and About pages.'], ['ownerRole', 'Founder role'], ['more', 'Button on the home page']]],
    ['stats', 'Company figures', '/about', { item: 'figure', fixed: true, name: s => `${s.n}${s.s}`, sub: s => s.l, fields: [['n', 'Number', 'num'], ['s', 'Symbol after the number'], ['l', 'Label']] }],
    ['steps', 'Working process', '/', { item: 'step', fixed: true, name: s => s.t, fields: [['t', 'Step name'], ['d', 'Description', 'area']] }]],
  pages: [['pages', 'Page headings and introductions', '/services', [...head('services', 'Services'), ...head('portfolio', 'Portfolio'), ...head('blog', 'Blog'), ...head('quote', 'Quotation'), ...head('contact', 'Contact'), ...head('book', 'Booking'), ['process', 'Process heading']]]],
  seo: [['seo', 'Search titles and descriptions', '/', [...[['home', 'Home'], ['services', 'Services'], ['portfolio', 'Portfolio'], ['about', 'About'], ['contact', 'Contact'], ['quote', 'Quotation'], ['book', 'Booking'], ['blog', 'Blog']].flatMap(([k, l]) => [[k, `${l}: search title`, , 'About 60 characters.'], [k + 'Text', `${l}: search description`, 'area', 'About 155 characters.']]), ['faq', 'Home page questions', 'lines', 'One per line, in the form: Question? | Answer']]]],
  legal: [['legal', 'Privacy policy and terms', '/privacy-policy', [['updated', 'Last updated', 'date'], ['privacy', 'Privacy policy', 'long', 'Use ## for headings and - for lists.'], ['terms', 'Terms and conditions', 'long', 'Use ## for headings and - for lists.']]]],
  settings: [['site', 'Contact details and labels', '/contact', [['email', 'Email address'], ['whatsapp', 'WhatsApp number', , 'With country code, for example +880 1XXX XXXXXX. While empty, the button opens the contact page.'], ['waLabel', 'WhatsApp label'], ['waText', 'WhatsApp opening message', 'area'], ['book', 'Booking button'], ['quote', 'Quotation button'], ['footer', 'Footer text', 'area'], ['linkedin', 'LinkedIn address'], ['instagram', 'Instagram address'], ['facebook', 'Facebook address'], ['x', 'X address']]]],
}

const dirty = new Set()
export const guard = async () => { if (!dirty.size || await ask({ icon: 'doc', title: 'Leave without saving?', text: 'Your unsaved changes on this page will be lost.', yes: 'Leave page', no: 'Keep editing' })) { dirty.clear(); return true } return false }
const useDirty = (id, on) => useEffect(() => { on ? dirty.add(id) : dirty.delete(id); const f = e => dirty.size && e.preventDefault(); addEventListener('beforeunload', f); return () => { dirty.delete(id); removeEventListener('beforeunload', f) } }, [id, on])

export default function Content({ tab }) {
  return <div className="cms">{VIEWS[tab].map(([k, t, url, spec]) => <Section key={tab + k} k={k} title={t} url={url} spec={spec} />)}{tab === 'settings' && <Backup />}</div>
}

function Section({ k, title, url, spec }) {
  const all = useContent(), live = all[k], arr = Array.isArray(live)
  const [v, set] = useState(() => structuredClone(live)), [msg, setMsg] = useState(''), [base, setBase] = useState(live)
  if (base !== live) { setBase(live); set(structuredClone(live)) } // saved or restored elsewhere
  const on = JSON.stringify(v) !== JSON.stringify(live)
  useDirty(title, on)
  const save = () => { try { saveSection(k, v); setMsg('Saved. The website is updated.') } catch { setMsg('Not saved: browser storage is full. Remove some uploaded images and try again.') } }
  const restore = async () => { if (await ask({ icon: 'clock', title: 'Restore the original content?', text: `Every edit made to “${title}” will be removed. This cannot be undone.`, yes: 'Restore' })) { resetSection(k); setMsg('Original content restored.') } }
  return (
    <section className="panel sect">
      <header><h2>{title}</h2><a href={url} target="_blank" rel="noreferrer">View page</a>{isEdited(k) && <button onClick={restore}>Restore original</button>}</header>
      {arr ? <Items v={v} set={set} spec={spec} cats={all.services.map(s => s.cat)} /> : <div className="flds">{spec.map(f => <Field key={f[0]} f={f} v={v[f[0]]} on={x => set({ ...v, [f[0]]: x })} />)}</div>}
      <footer className={on ? 'live' : ''}><span role="status">{on ? 'Unsaved changes' : msg}</span>{on && <button className="btn line" onClick={async () => await ask({ title: 'Discard your changes?', text: `Unsaved changes to “${title}” will be lost.`, yes: 'Discard', no: 'Keep editing' }) && set(structuredClone(live))}>Discard</button>}<button className="btn amber" disabled={!on} onClick={save}>Save changes</button></footer>
    </section>
  )
}

function Items({ v, set, spec, cats }) {
  const [open, setOpen] = useState(-1)
  const move = (i, d) => { const n = [...v];[n[i], n[i + d]] = [n[i + d], n[i]]; set(n); setOpen(open === i ? i + d : open === i + d ? i : open) }
  return <div className="items">
    {(spec.note || !spec.fixed) && <div className="inote"><p>{spec.note}</p>{!spec.fixed && <button className="btn line" onClick={() => { set([{ ...spec.blank }, ...v]); setOpen(0) }}><Icon n="plus" s={18} />Add {spec.item}</button>}</div>}
    {v.map((it, i) => <div key={i} className={`item ${open === i ? 'open' : ''}`}>
      <div className="bar"><button className="ttl" aria-expanded={open === i} onClick={() => setOpen(open === i ? -1 : i)}>
        {spec.pic && (it[spec.pic] ? <img src={src(it[spec.pic])} alt="" loading="lazy" /> : <span className="noimg"><Icon n="image" s={22} /></span>)}<span><b>{spec.name(it) || `New ${spec.item}`}</b>{spec.sub && <small>{spec.sub(it)}</small>}</span><Icon n="down" s={18} /></button>
        {!spec.fixed && <><button className="sq upb" disabled={!i} onClick={() => move(i, -1)} aria-label="Move up"><Icon n="down" s={18} /></button><button className="sq" disabled={i === v.length - 1} onClick={() => move(i, 1)} aria-label="Move down"><Icon n="down" s={18} /></button>
          <button className="sq" aria-label={`Delete ${spec.name(it) || spec.item}`} onClick={async () => { if (!await ask({ title: `Delete this ${spec.item}?`, text: `“${spec.name(it) || `New ${spec.item}`}” will be removed from the website when you save your changes.` })) return; set(v.filter((_, n) => n !== i)); setOpen(-1) }}><Icon n="trash" s={18} /></button></>}</div>
      <AnimatePresence initial={false}>{open === i && <motion.div initial={{ height: 0, opacity: 0 }} animate={{ height: 'auto', opacity: 1 }} exit={{ height: 0, opacity: 0 }} transition={{ duration: .35, ease: [.16, 1, .3, 1] }} style={{ overflow: 'hidden' }}><div className="flds">{spec.fields.map(f => <Field key={f[0]} f={f} v={it[f[0]]} cats={cats} on={x => set(v.map((o, n) => n === i ? { ...o, [f[0]]: x } : o))} />)}</div></motion.div>}</AnimatePresence>
    </div>)}</div>
}

function Field({ f: [, label, type = 'text', help], v, on, cats }) {
  const p = { value: v ?? '', onChange: e => on(e.target.value) }, hint = help && <small>{help}</small>
  if (type === 'image') return <Upload label={label} v={v} on={on} help={help} />
  if (type === 'cat') return <label>{label}<select {...p}>{cats.map(c => <option key={c}>{c}</option>)}</select></label>
  if (type === 'stars') return <label>{label}<select value={v ?? 5} onChange={e => on(+e.target.value)}>{[5, 4, 3, 2, 1].map(n => <option key={n} value={n}>{n} {n === 1 ? 'star' : 'stars'}</option>)}</select></label>
  if (type === 'lines') return <label className="wide">{label}<textarea rows={Math.max(3, v.length + 1)} value={v.join('\n')} onChange={e => on(e.target.value.split('\n'))} onBlur={() => on(v.map(x => x.trim()).filter(Boolean))} />{hint}</label>
  if (type === 'area' || type === 'long') return <label className="wide">{label}<textarea rows={type === 'long' ? 16 : 3} {...p} />{hint}</label>
  return <label>{label}<input type={type === 'num' ? 'number' : type === 'date' ? 'date' : 'text'} step="any" {...p} onChange={e => on(type === 'num' ? +e.target.value : e.target.value)} />{hint}</label>
}

// Crops to 5:4 and compresses, so photos straight from a phone or export stay light.
async function shrink(file) {
  const b = await createImageBitmap(file), W = 1200, H = 960, k = Math.max(W / b.width, H / b.height), c = document.createElement('canvas')
  c.width = W; c.height = H
  const x = c.getContext('2d'); x.fillStyle = '#fff'; x.fillRect(0, 0, W, H); x.drawImage(b, (W - b.width * k) / 2, (H - b.height * k) / 2, b.width * k, b.height * k)
  return c.toDataURL('image/webp', .78)
}
function Upload({ label, v, on, help }) {
  const r = useRef(null), [err, setErr] = useState(''), [over, setOver] = useState(false)
  const take = async f => { if (!f) return; setErr(''); try { on(await shrink(f)) } catch { setErr('This file could not be read. Please use a JPG, PNG or WebP image.') } }
  return <div className="wide up"><b>{label}</b><div className={over ? 'over' : ''} onDragOver={e => { e.preventDefault(); setOver(true) }} onDragLeave={() => setOver(false)} onDrop={e => { e.preventDefault(); setOver(false); take(e.dataTransfer.files[0]) }}>
    {v ? <img src={src(v)} alt="Current image" /> : <span className="noimg"><Icon n="image" s={34} w={1.5} /></span>}
    <div><button type="button" className="btn line" onClick={() => r.current.click()}>{v ? 'Replace image' : 'Choose image'}</button><small>{help || 'Drag an image here, or choose a file.'}</small>{err && <p className="err" role="alert">{err}</p>}</div>
    <input ref={r} type="file" accept="image/*" hidden onChange={e => { take(e.target.files[0]); e.target.value = '' }} /></div></div>
}

function Backup() {
  const r = useRef(null), [msg, setMsg] = useState('')
  const down = () => { const a = document.createElement('a'); a.href = URL.createObjectURL(new Blob([exportAll()], { type: 'application/json' })); a.download = `hashtarg-content-${new Date().toISOString().slice(0, 10)}.json`; a.click(); setTimeout(() => URL.revokeObjectURL(a.href), 1000) }
  const load = async f => { if (!f || !await ask({ icon: 'doc', title: 'Restore this backup?', text: `“${f.name}” will replace every current content edit. This cannot be undone.`, yes: 'Restore backup' })) return; try { importAll(await f.text()); setMsg('Backup restored.') } catch { setMsg('This file is not a valid content backup.') } }
  return <section className="panel sect"><header><h2>Content backup</h2></header><div className="bkp"><p>Download every content edit as one file, or restore a file you saved earlier.</p><div><button className="btn line" onClick={down}>Download backup</button><button className="btn line" onClick={() => r.current.click()}>Restore backup</button><span role="status">{msg}</span></div><input ref={r} type="file" accept="application/json" hidden onChange={e => { load(e.target.files[0]); e.target.value = '' }} /></div></section>
}
