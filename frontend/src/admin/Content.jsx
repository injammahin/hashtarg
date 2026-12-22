import { useEffect, useRef, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import Icon from '../components/Icon'
import { ask } from './Confirm'
import { useContent, useStatus, load, current, saveSection, resetSection, isEdited, exportAll, importAll, src } from '../content/content'
import { api } from '../api'

/* What can be edited. Field: [key, label, type, help]. Types: text (default), area, long, num, lines, image, portrait, icon, cat, stars, date.
   A field without a key is a small heading inside the form. One section may show only some of its fields; the others are kept as they are. */
const head = (k, l) => [[k, `${l}: heading`], [k + 'Hot', `${l}: highlighted words`, , 'Must match words in the heading exactly.'], [k + 'Text', `${l}: introduction`, 'area']]
const HOT = ['hot', 'Highlighted words', , 'Shown in amber. Must match words in the heading exactly.']
const FAQ = 'One per line, in the form: Question? | Answer', NAME = 'Write {service} where the service name should appear.', T = 'About 60 characters. Include the words clients search for.', D = 'About 155 characters.'
const found = (k, l) => [[k, `${l}: search title`, , T], [k + 'Text', `${l}: search description`, 'area', D]]

const CTA = ['cta', 'Closing invitation and enquiry form', '/#enquiry', [['title', 'Heading'], HOT, ['text', 'Text', 'area'], ['points', 'Assurances', 'lines', 'One per line. Shown with a check mark.'], [, 'Enquiry form'], ['form', 'Form heading'], ['formText', 'Form introduction'], ['formBtn', 'Form button'], ['thanks', 'Message after sending'], ['thanksText', 'Text below that message', 'area']]]
const STATS = ['stats', 'Company figures', '/about', { item: 'figure', fixed: true, name: s => `${s.n}${s.s}`, sub: s => s.l, fields: [['n', 'Number', 'num'], ['s', 'Symbol after the number'], ['l', 'Label'], ['icon', 'Icon', 'icon']] }]
const STEPS = ['steps', 'Working process', '/', { item: 'step', fixed: true, note: 'These three steps are shown on the home, Services and About pages, and on every service page.', name: s => s.t, fields: [['t', 'Step name'], ['d', 'Description', 'area'], ['icon', 'Icon', 'icon']] }]
const REVIEWS = ['reviews', 'Client reviews', '/', { item: 'review', name: s => s.a, sub: s => s.l, blank: { q: '', r: 5, a: '', l: '', img: '' }, note: 'With six or more reviews, the moving rows show each full review. Publish only genuine client feedback.', fields: [['a', 'Client name'], ['l', 'Country'], ['r', 'Stars', 'stars'], ['q', 'Review', 'area'], ['img', 'Client photo', 'image', 'Optional. A neutral placeholder portrait is shown while this is empty.']] }]
const RATING = [['reviews', 'Reviews heading'], ['score', 'Average rating'], ['scoreText', 'Text below the rating', 'area']]
const FOUNDER = [['heading', 'Story heading', , 'A year in this heading is also shown behind the portrait.'], ['body', 'Story', 'long', 'Leave an empty line between paragraphs. The home page shows the first two.'], ['owner', 'Founder portrait', 'portrait'], ['ownerName', 'Founder name', , 'Shown with the portrait on the home and About pages.'], ['ownerRole', 'Founder role'], ['more', 'Button on the home page']]

const VIEWS = {
  home: [
    ['hero', 'Opening section', '/', [['title', 'Heading'], HOT, ['before', 'Text before the changing service name'], ['after', 'Text after it'], ['second', 'Second button'], ['rating', 'Rating'], ['t1', 'Rating text'], ['t2', 'Second fact'], ['t3', 'Third fact']]],
    ['home', 'Section texts', '/', [[, 'Services'], ['services', 'Services heading'], ['servicesText', 'Services introduction', 'area'], [, 'From raw data to a business case'], ['compare', 'Heading'], ['compareText', 'Text', 'area'], ['flow', 'Stages', 'lines', 'Exactly three lines, in the form: Title: description'], [, 'Who we help'], ['help', 'Heading'], ['helpText', 'Text', 'area'], ['helpList', 'Needs', 'lines', 'One per line.'], [, 'Separate services, such as web portals'], ['portalTag', 'Label'], ['portalLine', 'Main line'], ['portalBtn', 'Button'], ['portalAi', 'Optional extra: heading'], ['portalAiText', 'Optional extra: text', 'area', 'Shown beside the picture and on the page of the service. Leave the heading empty to hide it.'], [, 'Projects and process'], ['work', 'Projects heading'], ['workBtn', 'Projects button'], ['story', 'Process heading'], [, 'Reviews'], ...RATING, [, 'Frequently asked questions'], ['faq', 'Questions heading', , 'Also used on the service pages.'], ['faqText', 'Text below it']]],
    STEPS, ['about', 'Founder and story', '/', FOUNDER], REVIEWS, STATS,
    ['seo', 'Questions and search result', '/', [['faq', 'Frequently asked questions', 'lines', FAQ], ...found('home', 'Home')]], CTA],
  services: [
    ['services', 'Services', '/services', { item: 'service', name: s => s.title, sub: s => s.cat, pic: 'cover', blank: { cat: '', title: '', path: '', word: '', icon: 'doc', own: false, text: '', points: [], fit: [], cover: '', faq: [], steps: [], seoT: '', seoD: '' }, note: 'Each service has its own page. Use the arrows to change the order.', gone: 'Its page will be removed from the website when you save your changes.',
      fields: [['title', 'Service name'], ['cat', 'Short label', , 'Shown in filters and buttons, for example Excel. Projects follow when you rename it.'], ['word', 'Name in the opening section', , 'Completes the sentence “We design and deliver …”.'], ['path', 'Web address', , 'Leave empty to use the service name. Changing it breaks links that clients and search engines already have.'], ['icon', 'Icon', 'icon'], ['text', 'Description', 'area'], ['points', 'What is included', 'lines', 'One item per line.'], ['fit', 'Typical applications', 'lines', 'One item per line. The first two are shown in the menu.'], ['cover', 'Image', 'image'], ['faq', 'Frequently asked questions', 'lines', FAQ], ['own', 'Separate service', 'check', 'Shown in its own section on the home and Services pages, like the web portals. Its page links only to separate services.'], ['steps', 'Own working process', 'lines', 'Optional. One step per line, in the form: Title: description. While empty, the general process is shown.'], ['seoT', 'Search title', , T], ['seoD', 'Search description', 'area', D]] }],
    ['pages', 'Services page', '/services', [['services', 'Heading'], ['servicesHot', 'Highlighted words', , 'Must match words in the heading exactly.'], ['servicesText', 'Introduction', 'area'], ['process', 'Process heading']]],
    ['servicePage', 'Texts on every service page', '/services', [['included', 'Included heading'], ['apps', 'Applications heading'], ['appsText', 'Applications text', 'area'], ['work', 'Projects heading', , NAME], ['workBtn', 'Projects button'], ['related', 'Articles heading'], ['relatedBtn', 'Articles button'], ['next', 'Label above the next service'], ['explore', 'Link to a service', , NAME]]],
    STEPS, ['seo', 'Search result', '/services', found('services', 'Services')], CTA],
  portfolio: [
    ['work', 'Projects', '/portfolio', { item: 'project', name: s => s.t, sub: s => s.c, pic: 'img', blank: { img: '', t: '', d: '', c: '' }, note: 'The first six projects are featured on the home page. Use the arrows to change the order.', fields: [['t', 'Client or project name'], ['d', 'Short description'], ['c', 'Category', 'cat', 'Categories are the services.'], ['img', 'Image', 'image', 'Any size. It is cropped to 5:4 and compressed automatically.'], ['before', 'Before image', 'image', 'Optional. The material as the client supplied it. While the project is one of the first six, the home page shows a before and after comparison.']] }],
    ['pages', 'Portfolio page', '/portfolio', [['portfolio', 'Heading'], ['portfolioHot', 'Highlighted words', , 'Must match words in the heading exactly.'], ['portfolioText', 'Introduction', 'area']]],
    ['seo', 'Search result', '/portfolio', found('portfolio', 'Portfolio')], CTA],
  blog: [
    ['posts', 'Articles', '/blog', { item: 'article', name: s => s.t, sub: s => s.c, pic: 'img', blank: { slug: '', t: '', c: 'Presentations', d: new Date().toISOString().slice(0, 10), art: '', svc: '', img: '', alt: '', s: '', key: [], body: '', faq: [] }, note: 'The first article is the lead story. Use the arrows to change the order.', fields: [['t', 'Title'], ['slug', 'Web address', , 'Lowercase words with hyphens. Do not change it after publication. Leave empty to use the title.'], ['c', 'Topic'], ['d', 'Date', 'date'], ['svc', 'Related service', 'cat', 'Shown beside the article and on the page of that service.'], ['s', 'Summary', 'area', 'Shown on the blog page and in search results. Keep it below 160 characters.'], ['key', 'Key points', 'lines', 'One per line.'], ['body', 'Article', 'long', 'Leave an empty line between blocks. ## heading, - list item, 1. numbered item, > highlighted note, **bold**, [link text](/page). Chart: ::bars Title | Label 40 | Label 90*   Comparison: ::pair Avoid: text | Prefer: text   Image: ::image address | caption'], ['faq', 'Frequently asked questions', 'lines', FAQ], ['img', 'Cover image', 'image', 'Optional. Cover artwork is drawn automatically while this is empty.'], ['alt', 'Image description', , 'One sentence for search engines and screen readers.']] }]],
  reviews: [REVIEWS, ['home', 'Rating summary', '/', RATING]],
  about: [['about', 'About page', '/about', [['title', 'Heading'], HOT, ['text', 'Introduction', 'area'], ...FOUNDER]], STATS, STEPS],
  pages: [['pages', 'Page headings and introductions', '/services', [...head('services', 'Services'), ...head('portfolio', 'Portfolio'), ...head('blog', 'Blog'), ...head('quote', 'Quotation'), ...head('contact', 'Contact'), ...head('book', 'Booking'), ['process', 'Process heading']]]],
  seo: [['seo', 'Search titles and descriptions', '/', [...[['home', 'Home'], ['services', 'Services'], ['portfolio', 'Portfolio'], ['about', 'About'], ['contact', 'Contact'], ['quote', 'Quotation'], ['book', 'Booking'], ['blog', 'Blog']].flatMap(x => found(...x)), ['faq', 'Home page questions', 'lines', FAQ]]]],
  legal: [['legal', 'Privacy policy and terms', '/privacy-policy', [['updated', 'Last updated', 'date'], ['privacy', 'Privacy policy', 'long', 'Use ## for headings and - for lists.'], ['terms', 'Terms and conditions', 'long', 'Use ## for headings and - for lists.']]]],
  settings: [['site', 'Contact details and labels', '/contact', [['email', 'Email address'], ['whatsapp', 'WhatsApp number', , 'With country code, for example +880 1XXX XXXXXX. While empty, the button opens the contact page.'], ['waLabel', 'WhatsApp label'], ['waText', 'WhatsApp opening message', 'area'], ['book', 'Booking button'], ['quote', 'Quotation button'], [, 'Footer'], ['footTitle', 'Invitation above the footer'], ['footText', 'Invitation text'], ['footer', 'Footer text', 'area'], ['linkedin', 'LinkedIn address'], ['instagram', 'Instagram address'], ['facebook', 'Facebook address'], ['x', 'X address'], [, 'Consultation reminder, shown once per visit'], ['askTitle', 'Heading'], ['askText', 'Text', 'area'], ['askBtn', 'Button']]]],
}

const dirty = new Set()
export const guard = async () => { if (!dirty.size || await ask({ icon: 'doc', title: 'Leave without saving?', text: 'Your unsaved changes on this page will be lost.', yes: 'Leave page', no: 'Keep editing' })) { dirty.clear(); return true } return false }
const useDirty = (id, on) => useEffect(() => { on ? dirty.add(id) : dirty.delete(id); const f = e => dirty.size && e.preventDefault(); addEventListener('beforeunload', f); return () => { dirty.delete(id); removeEventListener('beforeunload', f) } }, [id, on])

export default function Content({ tab }) {
  const ok = useStatus() === 'ok', views = VIEWS[tab], [err, setErr] = useState('')
  // Editing starts from what is in the database now, never from an older copy in this browser.
  const get = () => { setErr(''); load().catch(e => setErr(e.message)) }
  useEffect(() => { get() }, []) // eslint-disable-line
  if (!ok) return <section className="panel wait" role="status">{err ? <><b>The content could not be loaded</b><p>{err}</p><button className="btn amber" onClick={get}>Try again</button></> : <p>Loading content</p>}</section>
  return <div className="cms">
    {views.length > 2 && <nav className="jump" aria-label="Sections">{views.map(([k, t]) => <button key={k} type="button" className="btn line" onClick={() => document.getElementById('sect-' + k).scrollIntoView({ behavior: 'smooth' })}>{t}</button>)}</nav>}
    {tab === 'home' && <p className="also">The services on the home page are managed under Services, and the featured projects under Portfolio.</p>}
    {views.map(([k, t, url, spec]) => <Section key={tab + k} k={k} title={t} url={url} spec={spec} />)}{tab === 'settings' && <><Password /><Backup /></>}</div>
}

const cap = t => t[0].toUpperCase() + t.slice(1)
// Says which item or field a message from the server is about.
function explain(e, spec) {
  const [, a] = (e.field || '').split('.')
  if (Array.isArray(spec)) { const f = spec.find(f => f[0] === a); return f ? e.message.replace(/^The data\.\S+( field)?/, `“${f[1]}”`) : e.message }
  return /^\d+$/.test(a || '') ? `${cap(spec.item)} ${+a + 1}: ${e.message}` : e.message
}

function Section({ k, title, url, spec }) {
  const all = useContent(), live = all[k], arr = Array.isArray(live), keys = arr ? null : spec.map(f => f[0]).filter(Boolean)
  const [v, set] = useState(() => structuredClone(live)), [msg, setMsg] = useState(''), [bad, setBad] = useState(false), [busy, setBusy] = useState(false), [open, setOpen] = useState(-1), [base, setBase] = useState(live)
  if (base !== live) { setBase(live); set(structuredClone(live)) } // saved or restored elsewhere
  const on = JSON.stringify(v) !== JSON.stringify(live)
  useDirty(title, on)
  const edit = x => { set(x); setBad(false) }
  const run = async (act, done) => {
    setBusy(true); setMsg(''); setBad(false)
    try { await act(); set(structuredClone(current(k))); setMsg(done) }
    catch (e) { setBad(true); setMsg(`Not saved. ${explain(e, spec)}`); const n = e.field?.split('.')[1]; if (arr && /^\d+$/.test(n || '')) setOpen(+n) }
    setBusy(false)
  }
  const save = () => run(() => saveSection(k, v), 'Saved. The website is updated.')
  const restore = async () => { if (await ask({ icon: 'clock', title: 'Restore the original content?', text: `Every edit made to “${title}” will be removed. This cannot be undone.`, yes: 'Restore' })) run(() => resetSection(k, keys), 'Original content restored.') }
  return (
    <section className="panel sect" id={'sect-' + k}>
      <header><h2>{title}</h2><a href={url} target="_blank" rel="noreferrer">View page</a>{isEdited(k, keys) && <button disabled={busy} onClick={restore}>Restore original</button>}</header>
      <fieldset className="lock" disabled={busy}>{arr ? <Items v={v} set={edit} spec={spec} cats={all.services.map(s => s.cat)} open={open} setOpen={setOpen} /> : <div className="flds">{spec.map((f, i) => f[0] ? <Field key={f[0]} f={f} v={v[f[0]]} on={x => edit(o => ({ ...o, [f[0]]: x }))} /> : <h3 key={i}>{f[1]}</h3>)}</div>}</fieldset>
      <footer className={on || bad ? 'live' : ''}><span role={bad ? 'alert' : 'status'} className={bad ? 'bad' : ''}>{busy ? 'Saving' : bad ? msg : on ? 'Unsaved changes' : msg}</span>{on && <button className="btn line" disabled={busy} onClick={async () => { if (await ask({ title: 'Discard your changes?', text: `Unsaved changes to “${title}” will be lost.`, yes: 'Discard', no: 'Keep editing' })) { set(structuredClone(live)); setBad(false); setMsg('') } }}>Discard</button>}<button className="btn amber" disabled={!on || busy} onClick={save}>Save changes</button></footer>
    </section>
  )
}

function Items({ v, set, spec, cats, open, setOpen }) {
  const move = (i, d) => { const n = [...v];[n[i], n[i + d]] = [n[i + d], n[i]]; set(n); setOpen(open === i ? i + d : open === i + d ? i : open) }
  return <div className="items">
    {(spec.note || !spec.fixed) && <div className="inote"><p>{spec.note}</p>{!spec.fixed && <button className="btn line" onClick={() => { const x = { ...structuredClone(spec.blank), ...(spec.blank.c === '' && { c: cats[0] }) }; if (spec.item === 'service') { set([...v, x]); setOpen(v.length) } else { set([x, ...v]); setOpen(0) } }}><Icon n="plus" s={18} />Add {spec.item}</button>}</div>}
    {v.map((it, i) => <div key={i} className={`item ${open === i ? 'open' : ''}`}>
      <div className="bar"><button className="ttl" aria-expanded={open === i} onClick={() => setOpen(open === i ? -1 : i)}>
        {spec.pic && (it[spec.pic] ? <img src={src(it[spec.pic])} alt="" loading="lazy" /> : <span className="noimg"><Icon n="image" s={22} /></span>)}<span><b>{spec.name(it) || `New ${spec.item}`}</b>{spec.sub && <small>{spec.sub(it)}</small>}</span><Icon n="down" s={18} /></button>
        {!spec.fixed && <><button className="sq upb" disabled={!i} onClick={() => move(i, -1)} aria-label="Move up"><Icon n="down" s={18} /></button><button className="sq" disabled={i === v.length - 1} onClick={() => move(i, 1)} aria-label="Move down"><Icon n="down" s={18} /></button>
          <button className="sq" aria-label={`Delete ${spec.name(it) || spec.item}`} onClick={async () => { if (!await ask({ title: `Delete this ${spec.item}?`, text: `“${spec.name(it) || `New ${spec.item}`}” ${spec.gone ? `will be deleted. ${spec.gone}` : 'will be removed from the website when you save your changes.'}` })) return; set(v.filter((_, n) => n !== i)); setOpen(-1) }}><Icon n="trash" s={18} /></button></>}</div>
      <AnimatePresence initial={false}>{open === i && <motion.div initial={{ height: 0, opacity: 0 }} animate={{ height: 'auto', opacity: 1 }} exit={{ height: 0, opacity: 0 }} transition={{ duration: .35, ease: [.16, 1, .3, 1] }} style={{ overflow: 'hidden' }}><div className="flds">{spec.fields.map(f => <Field key={f[0]} f={f} v={it[f[0]]} cats={cats} on={x => set(l => l.map((o, n) => n === i ? { ...o, [f[0]]: x } : o))} />)}</div></motion.div>}</AnimatePresence>
    </div>)}</div>
}

const ICONS = ['flow', 'portal', 'ai', 'deck', 'slides', 'sheet', 'bi', 'doc', 'image', 'dash', 'brief', 'build', 'deliver', 'delivered', 'satisfied', 'experience', 'rating', 'star', 'user', 'globe', 'clock', 'call', 'mail', 'search', 'check']
function Field({ f: [, label, type = 'text', help], v, on, cats }) {
  const p = { value: v ?? '', onChange: e => on(e.target.value) }, hint = help && <small>{help}</small>
  if (type === 'image' || type === 'portrait') return <Upload label={label} v={v} on={on} help={help} tall={type === 'portrait'} />
  if (type === 'check') return <label className="wide keep"><input type="checkbox" checked={!!v} onChange={e => on(e.target.checked)} />{label}{hint}</label>
  if (type === 'icon') return <div className="wide icons" role="group" aria-label={label}><b>{label}</b><div>{ICONS.map(n => <button key={n} type="button" aria-label={n} aria-pressed={v === n} onClick={() => on(n)}><Icon n={n} s={26} /></button>)}</div></div>
  if (type === 'cat') return <label>{label}<select {...p}>{!cats.includes(v) && <option value={v}>{v || 'Select'}</option>}{cats.map(c => <option key={c}>{c}</option>)}</select>{hint}</label>
  if (type === 'stars') return <label>{label}<select value={v ?? 5} onChange={e => on(+e.target.value)}>{[5, 4, 3, 2, 1].map(n => <option key={n} value={n}>{n} {n === 1 ? 'star' : 'stars'}</option>)}</select></label>
  if (type === 'lines') return <label className="wide">{label}<textarea rows={Math.max(3, (v || []).length + 1)} value={(v || []).join('\n')} onChange={e => on(e.target.value.split('\n'))} onBlur={() => on((v || []).map(x => x.trim()).filter(Boolean))} />{hint}</label>
  if (type === 'area' || type === 'long') return <label className="wide">{label}<textarea rows={type === 'long' ? 16 : 3} {...p} />{hint}</label>
  return <label>{label}<input type={type === 'num' ? 'number' : type === 'date' ? 'date' : 'text'} step="any" min={type === 'num' ? 0 : undefined} {...p} onChange={e => on(type === 'num' ? +e.target.value : e.target.value)} />{hint}</label>
}

// Crops and compresses in the browser, so photos straight from a phone or export stay light. The server stores a full and a small copy.
// Portraits are square and keep a transparent background, for a cut-out founder photo.
async function upload(file, tall) {
  let b; try { b = await createImageBitmap(file) } catch { throw new Error('This file could not be read. Please use a JPG, PNG or WebP image.') }
  const form = new FormData()
  for (const [name, W, H] of tall ? [['image', 800, 800], ['small', 400, 400]] : [['image', 1200, 960], ['small', 720, 576]]) {
    const k = Math.max(W / b.width, H / b.height), c = Object.assign(document.createElement('canvas'), { width: W, height: H }), x = c.getContext('2d')
    if (!tall) { x.fillStyle = '#fff'; x.fillRect(0, 0, W, H) }
    x.imageSmoothingQuality = 'high'; x.drawImage(b, (W - b.width * k) / 2, tall ? 0 : (H - b.height * k) / 2, b.width * k, b.height * k)
    const f = await new Promise(r => c.toBlob(r, 'image/webp', .82))
    form.append(name, f, `image.${f.type.split('/')[1]}`)
  }
  return (await api('admin/uploads', { method: 'POST', form, timeout: 60000 })).url
}
function Upload({ label, v, on, help, tall }) {
  const r = useRef(null), [err, setErr] = useState(''), [over, setOver] = useState(false), [busy, setBusy] = useState(false)
  const take = async f => { if (!f || busy) return; setErr(''); setBusy(true); try { on(await upload(f, tall)) } catch (e) { setErr(e.message) } setBusy(false) }
  return <div className="wide up"><b>{label}</b><div className={over ? 'over' : ''} onDragOver={e => { e.preventDefault(); setOver(true) }} onDragLeave={() => setOver(false)} onDrop={e => { e.preventDefault(); setOver(false); take(e.dataTransfer.files[0]) }}>
    {v ? <img src={src(v)} alt="Current image" className={tall ? 'tall' : ''} /> : <span className="noimg"><Icon n="image" s={34} w={1.5} /></span>}
    <div><button type="button" className="btn line" disabled={busy} onClick={() => r.current.click()}>{busy ? 'Uploading' : v ? 'Replace image' : 'Choose image'}</button><small>{help || (tall ? 'A square photo with a transparent background works best.' : 'Drag an image here, or choose a file.')}</small>{err && <p className="err" role="alert">{err}</p>}</div>
    <input ref={r} type="file" accept="image/*" hidden onChange={e => { take(e.target.files[0]); e.target.value = '' }} /></div></div>
}

function Password() {
  const [msg, setMsg] = useState(''), [bad, setBad] = useState(false), [busy, setBusy] = useState(false)
  const send = async e => {
    e.preventDefault(); const form = e.target; setBusy(true); setMsg(''); setBad(false)
    try { await api('admin/password', { method: 'PUT', body: Object.fromEntries(new FormData(form)) }); form.reset(); setMsg('Your password is changed. Other devices are signed out.') } catch (x) { setBad(true); setMsg(x.message) }
    setBusy(false)
  }
  return <form className="panel sect pass" onSubmit={send}><header><h2>Change password</h2></header>
    <div className="flds"><label>Current password<input type="password" name="current" required autoComplete="current-password" /></label><label>New password<input type="password" name="password" required minLength={8} autoComplete="new-password" /><small>At least 8 characters. A long phrase is safer than a short word with symbols.</small></label><label>Repeat the new password<input type="password" name="password_confirmation" required minLength={8} autoComplete="new-password" /></label></div>
    <footer><span role={bad ? 'alert' : 'status'} className={bad ? 'bad' : ''}>{msg}</span><button className="btn amber" disabled={busy}>Change password</button></footer></form>
}

function Backup() {
  const r = useRef(null), [msg, setMsg] = useState('')
  const down = () => { const a = document.createElement('a'); a.href = URL.createObjectURL(new Blob([exportAll()], { type: 'application/json' })); a.download = `hashtarg-content-${new Date().toISOString().slice(0, 10)}.json`; a.click(); setTimeout(() => URL.revokeObjectURL(a.href), 1000) }
  const load = async f => { if (!f || !await ask({ icon: 'doc', title: 'Restore this backup?', text: `“${f.name}” will replace every current content edit. This cannot be undone.`, yes: 'Restore backup' })) return; setMsg('Restoring'); try { await importAll(await f.text()); setMsg('Backup restored.') } catch (e) { setMsg(`The backup was not restored completely. ${e.message}`) } }
  return <section className="panel sect"><header><h2>Content backup</h2></header><div className="bkp"><p>Download the website content as one file, or restore a file you saved earlier. Uploaded pictures are not part of the file.</p><div><button className="btn line" onClick={down}>Download backup</button><button className="btn line" onClick={() => r.current.click()}>Restore backup</button><span role="status">{msg}</span></div><input ref={r} type="file" accept="application/json" hidden onChange={e => { load(e.target.files[0]); e.target.value = '' }} /></div></section>
}
