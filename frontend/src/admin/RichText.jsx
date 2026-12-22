import { useEffect, useMemo, useRef, useState } from 'react'
import { createPortal } from 'react-dom'
import { useEditor, EditorContent, Node, ReactNodeViewRenderer, NodeViewWrapper, mergeAttributes } from '@tiptap/react'
import StarterKit from '@tiptap/starter-kit'
import Link from '@tiptap/extension-link'
import Placeholder from '@tiptap/extension-placeholder'
import { FontAwesomeIcon as Fa } from '@fortawesome/react-fontawesome'
import { faBold, faItalic, faListUl, faListOl, faQuoteLeft, faLink, faImage, faChartBar, faTableColumns, faTable, faRotateLeft, faRotateRight, faCode, faPen, faTrashCan, faPlus, faXmark, faLinkSlash, faArrowUpRightFromSquare } from '@fortawesome/free-solid-svg-icons'
import { toDoc, toText, readBlock, writeBlock, blank, words } from './mdDoc'
import { useContent, src } from '../content/content'
import './richtext.css'

/* Rich text editor for long texts. The stored value stays the plain article format (content/md.js),
   so the public pages and the static pages for search engines read it as before. */

const NAMES = { bars: 'Chart', pair: 'Comparison', image: 'Image', table: 'Table' }
const ICON = { bars: faChartBar, pair: faTableColumns, image: faImage, table: faTable }

// Help texts written for the plain text box explain the markup. The editor makes that unnecessary, so only the other sentences are kept.
export const tip = help => (help || '').split(/(?<=\.)\s+(?=[A-Z])/).filter(s => !/##|\*\*|::|empty line|\]\(/.test(s)).join(' ').trim()

// A chart, comparison, image or table, kept as its exact text and shown as a preview card.
function Preview({ raw }) {
  const d = readBlock(raw)
  if (d.k === 'bars') { const max = Math.max(1, ...d.rows.map(r => parseFloat(String(r.v).replace(/,/g, '')) || 0)); return <div className="rtp-bars"><b>{d.t}</b>{d.rows.map((r, i) => <div key={i} className={r.hot ? 'hot' : ''}><span>{r.n}</span><i><u style={{ width: (parseFloat(String(r.v).replace(/,/g, '')) || 0) / max * 100 + '%' }} /></i><em>{r.v}</em></div>)}</div> }
  if (d.k === 'pair') return <div className="rtp-pair">{d.l.map((x, i) => <div key={i} className={i ? 'yes' : 'no'}><b>{x.h}</b><p>{x.t}</p></div>)}</div>
  if (d.k === 'image') return <figure className="rtp-img">{d.src ? <img src={src(d.src)} alt="" /> : <span className="rtp-none"><Fa icon={faImage} />No image chosen</span>}{d.cap && <figcaption>{d.cap}</figcaption>}</figure>
  return <div className="rtp-table"><table><tbody>{d.rows.map((r, i) => <tr key={i}>{r.map((c, j) => i ? <td key={j}>{c}</td> : <th key={j}>{c}</th>)}</tr>)}</tbody></table></div>
}
function BlockView({ node, editor, getPos, deleteNode, selected }) {
  const k = readBlock(node.attrs.raw).k, edit = () => editor.storage.mdBlock.open?.({ pos: getPos(), data: readBlock(node.attrs.raw) })
  return <NodeViewWrapper className={`rtb ${selected ? 'on' : ''}`} data-drag-handle="" onDoubleClick={edit}>
    <div className="rtb-head" contentEditable={false}><span><Fa icon={ICON[k]} />{NAMES[k]}</span>
      <span className="rtb-acts"><button type="button" onClick={edit}><Fa icon={faPen} />Edit</button><button type="button" className="del" aria-label={`Remove ${NAMES[k].toLowerCase()}`} onClick={deleteNode}><Fa icon={faTrashCan} /></button></span></div>
    <div contentEditable={false}><Preview raw={node.attrs.raw} /></div>
  </NodeViewWrapper>
}
const MdBlock = Node.create({
  name: 'mdBlock', group: 'block', atom: true, draggable: true, selectable: true,
  addStorage: () => ({ open: null }),
  addAttributes: () => ({ raw: { default: '', parseHTML: e => e.getAttribute('data-raw') || '', renderHTML: a => ({ 'data-raw': a.raw }) } }),
  parseHTML: () => [{ tag: 'div[data-md-block]' }],
  renderHTML: ({ HTMLAttributes }) => ['div', mergeAttributes(HTMLAttributes, { 'data-md-block': '' })],
  addNodeView: () => ReactNodeViewRenderer(BlockView),
})

// The small forms for the special blocks.
const strip = s => s.replace(/\|/g, '')
function BlockForm({ form, close, save, upload, host }) {
  const [d, setD] = useState(form.data), [busy, setBusy] = useState(false), [err, setErr] = useState(''), file = useRef(null), set = p => setD(o => ({ ...o, ...p }))
  // Escape closes only this form, not the item window behind it.
  useEffect(() => { const k = e => { if (e.key === 'Escape') { e.preventDefault(); e.stopPropagation(); close() } }; addEventListener('keydown', k, true); return () => removeEventListener('keydown', k, true) }, [close])
  const row = (key, i, p) => set({ [key]: d[key].map((r, n) => n === i ? { ...r, ...p } : r) })
  const take = async f => { if (!f) return; setErr(''); setBusy(true); try { set({ src: await upload(f) }) } catch (e) { setErr(e.message) } setBusy(false) }
  const ok = d.k === 'image' ? !!d.src.trim() : d.k === 'bars' ? d.rows.some(r => r.n.trim() && r.v !== '') : d.k === 'pair' ? d.l.some(x => x.t.trim()) : d.rows.some(r => r.some(c => c.trim()))
  const w = d.k === 'table' ? Math.max(...d.rows.map(r => r.length)) : 0
  return createPortal(<div className="rt-modal" onMouseDown={e => e.target === e.currentTarget && close()}>
    <form className="rt-dlg" role="dialog" aria-modal="true" aria-label={NAMES[d.k]} onSubmit={e => { e.preventDefault(); ok && save(writeBlock(d)) }}>
      <header><span><Fa icon={ICON[d.k]} /></span><div><h2>{form.pos == null ? 'Insert' : 'Edit'} {NAMES[d.k].toLowerCase()}</h2><p>{{ bars: 'A horizontal bar chart. Highlight the bar the reader should notice.', pair: 'Two short texts side by side, for example what to avoid and what to do instead.', image: 'An image across the article, with an optional caption.', table: 'A table with a heading row. Keep cells short.' }[d.k]}</p></div><button type="button" className="x" aria-label="Close" onClick={close}><Fa icon={faXmark} /></button></header>
      <div className="rt-dbody">
        {d.k === 'bars' && <><label>Chart title<input autoFocus value={d.t} onChange={e => set({ t: strip(e.target.value) })} /></label>
          <div className="rt-rows"><span className="rt-rh"><b>Label</b><b>Value</b><b>Highlight</b></span>{d.rows.map((r, i) => <div key={i} className="rt-row bars"><input aria-label={`Label ${i + 1}`} value={r.n} onChange={e => row('rows', i, { n: strip(e.target.value) })} /><input aria-label={`Value ${i + 1}`} inputMode="decimal" value={r.v} onChange={e => row('rows', i, { v: e.target.value.replace(/[^\d.,-]/g, '') })} /><label className="rt-chk"><input type="checkbox" checked={r.hot} onChange={e => row('rows', i, { hot: e.target.checked })} /><span className="sr-only">Highlight bar {i + 1}</span></label><button type="button" className="rt-rm" aria-label={`Remove bar ${i + 1}`} disabled={d.rows.length < 2} onClick={() => set({ rows: d.rows.filter((_, n) => n !== i) })}><Fa icon={faTrashCan} /></button></div>)}
            <button type="button" className="rt-add" onClick={() => set({ rows: [...d.rows, { n: '', v: '', hot: false }] })}><Fa icon={faPlus} />Add bar</button></div></>}
        {d.k === 'pair' && <div className="rt-pairs">{d.l.map((x, i) => <div key={i} className={`rt-pc ${i ? 'yes' : 'no'}`}><label>Heading<input autoFocus={!i} value={x.h} onChange={e => row('l', i, { h: strip(e.target.value).replace(/:/g, '') })} /></label><label>Text<textarea rows={4} value={x.t} onChange={e => row('l', i, { t: strip(e.target.value).replace(/\n/g, ' ') })} /></label>{d.l.length > 2 && <button type="button" className="rt-rm" aria-label={`Remove column ${i + 1}`} onClick={() => set({ l: d.l.filter((_, n) => n !== i) })}><Fa icon={faTrashCan} /></button>}</div>)}</div>}
        {d.k === 'image' && <><div className="rt-imgpick">{d.src ? <img src={src(d.src)} alt="" /> : <span className="rtp-none"><Fa icon={faImage} />No image chosen</span>}
          <div>{upload && <button type="button" className="btn line" disabled={busy} onClick={() => file.current.click()}><Fa icon={faImage} />{busy ? 'Uploading' : d.src ? 'Replace image' : 'Upload image'}</button>}<small>JPG, PNG or WebP. The image is resized and compressed for the web.</small>{err && <p className="rt-err" role="alert">{err}</p>}</div>
          <input ref={file} type="file" accept="image/*" hidden onChange={e => { take(e.target.files[0]); e.target.value = '' }} /></div>
          <label>Or image address<input value={d.src} placeholder="/photos/… or https://…" onChange={e => set({ src: strip(e.target.value).trim() })} /></label>
          <label>Caption<input value={d.cap} placeholder="Optional. Also used as the image description." onChange={e => set({ cap: strip(e.target.value) })} /></label></>}
        {d.k === 'table' && <div className="rt-grid"><div className="rt-gscroll"><table><tbody>{d.rows.map((r, i) => <tr key={i}>{Array.from({ length: w }, (_, j) => <td key={j}><input aria-label={`Row ${i + 1}, column ${j + 1}`} className={i ? '' : 'th'} value={r[j] || ''} placeholder={i ? '' : 'Heading'} onChange={e => set({ rows: d.rows.map((o, n) => n === i ? Array.from({ length: w }, (_, m) => m === j ? strip(e.target.value) : o[m] || '') : o) })} /></td>)}<td className="rt-gx">{i > 0 && <button type="button" className="rt-rm" aria-label={`Remove row ${i + 1}`} onClick={() => set({ rows: d.rows.filter((_, n) => n !== i) })}><Fa icon={faTrashCan} /></button>}</td></tr>)}</tbody></table></div>
          <span className="rt-gb"><button type="button" className="rt-add" onClick={() => set({ rows: [...d.rows, Array(w).fill('')] })}><Fa icon={faPlus} />Add row</button><button type="button" className="rt-add" disabled={w > 7} onClick={() => set({ rows: d.rows.map(r => [...r, '']) })}><Fa icon={faPlus} />Add column</button>{w > 2 && <button type="button" className="rt-add" onClick={() => set({ rows: d.rows.map(r => r.slice(0, w - 1)) })}><Fa icon={faTrashCan} />Remove last column</button>}</span></div>}
      </div>
      <footer><button type="button" className="btn line" onClick={close}>Cancel</button><button className="btn amber" disabled={!ok || busy}>{form.pos == null ? 'Insert' : 'Save changes'}</button></footer>
    </form></div>, host || document.body)
}

// The address box for links, with the pages of this website as suggestions.
function LinkBox({ editor, close, pages }) {
  const cur = editor.getAttributes('link').href || '', empty = editor.state.selection.empty && !editor.isActive('link')
  const [h, setH] = useState(cur), [t, setT] = useState(''), inp = useRef(null)
  useEffect(() => { inp.current?.focus() }, [])
  const q = h.trim().toLowerCase(), list = pages.filter(([p, n]) => !q || p.includes(q) || n.toLowerCase().includes(q)).slice(0, 6)
  const fix = v => { v = v.trim(); return !v || /^(\/|https?:|mailto:)/.test(v) ? v : /^[\w.-]+@[\w.-]+\.\w+$/.test(v) ? 'mailto:' + v : /^[\w-]+(\.[\w-]+)+/.test(v) ? 'https://' + v : '/' + v.replace(/^\/+/, '') }
  const apply = (v = h, label = t) => {
    const href = fix(v); if (!href) return close()
    const c = editor.chain().focus()
    if (empty) c.insertContent({ type: 'text', text: (label || pages.find(p => p[0] === href)?.[1] || href).trim(), marks: [{ type: 'link', attrs: { href } }] }).run()
    else c.extendMarkRange('link').setLink({ href }).run()
    close()
  }
  return <div className="rt-link" role="dialog" aria-label="Link" onKeyDown={e => { if (e.key === 'Escape') { e.preventDefault(); close(); editor.commands.focus() } }}>
    <form onSubmit={e => { e.preventDefault(); apply() }}>
      {empty && <label>Text<input value={t} onChange={e => setT(e.target.value.replace(/[\[\]]/g, ''))} placeholder="Words to click" /></label>}
      <label>Address<input ref={inp} value={h} onChange={e => setH(e.target.value)} placeholder="/contact or https://…" /></label>
      <span className="rt-lb"><button className="btn amber">{cur ? 'Update link' : 'Add link'}</button>{cur && <button type="button" className="btn line" onClick={() => { editor.chain().focus().extendMarkRange('link').unsetLink().run(); close() }}><Fa icon={faLinkSlash} />Remove</button>}{/^https?:/.test(cur) && <a className="btn line" href={cur} target="_blank" rel="noreferrer" aria-label="Open link in a new tab"><Fa icon={faArrowUpRightFromSquare} /></a>}</span>
    </form>
    {!!list.length && <div className="rt-sug"><small>Pages on this website</small>{list.map(([p, n]) => <button type="button" key={p} onClick={() => apply(p, t || n)}><b>{n}</b><span>{p}</span></button>)}</div>}
  </div>
}

const B = ({ on, label, keys, icon, children, ...p }) => <button type="button" className={on ? 'on' : ''} aria-pressed={on === undefined ? undefined : !!on} aria-label={label} data-tip={keys ? `${label} (${keys})` : label} onMouseDown={e => e.preventDefault()} {...p}>{icon ? <Fa icon={icon} /> : children}</button>
const MOD = typeof navigator !== 'undefined' && /Mac|iPhone|iPad/.test(navigator.platform) ? '⌘' : 'Ctrl+'

export default function RichText({ value, onChange, upload, invalid, placeholder = 'Start writing. Select text to make it bold, add a link or turn it into a heading.' }) {
  const last = useRef(value || ''), box = useRef(null), [source, setSource] = useState(false), [link, setLink] = useState(false), [form, setForm] = useState(null)
  const { services = [], posts = [] } = useContent() || {}
  const pages = useMemo(() => [['/', 'Home'], ['/services', 'Services'], ['/portfolio', 'Portfolio'], ['/about', 'About'], ['/blog', 'Blog'], ['/contact', 'Contact'], ['/get-a-quote', 'Get a quote'], ['/book', 'Book a call'], ...services.map(s => [s.path, s.title]), ...posts.filter(p => p.slug).map(p => [`/blog/${p.slug}`, p.t])], [services, posts])
  const editor = useEditor({
    extensions: [StarterKit.configure({ code: false, codeBlock: false, horizontalRule: false, strike: false, heading: { levels: [2, 3] } }), Link.configure({ openOnClick: false, autolink: true, linkOnPaste: true, HTMLAttributes: { rel: null, target: null } }), Placeholder.configure({ placeholder }), MdBlock],
    content: toDoc(value || ''),
    editorProps: { attributes: { class: 'rt-doc', 'aria-label': 'Text', 'aria-multiline': 'true', role: 'textbox' } },
    onUpdate: ({ editor: e }) => { const t = toText(e.getJSON()); if (t !== last.current) { last.current = t; onChange(t) } },
  })
  // Text changed elsewhere (reset, import, the source view): show it in the editor.
  useEffect(() => { if (editor && (value || '') !== last.current) { last.current = value || ''; editor.commands.setContent(toDoc(value || ''), false) } }, [value, editor])
  useEffect(() => { if (editor) editor.storage.mdBlock.open = setForm }, [editor])
  const n = words(value), mins = Math.max(1, Math.round(n / 200))
  if (!editor) return <div className="rt"><div className="rt-doc rt-wait" /></div>
  const is = (t, a) => editor.isActive(t, a), ch = () => editor.chain().focus()
  const style = is('heading', { level: 2 }) ? 'h2' : is('heading', { level: 3 }) ? 'h3' : 'p'
  const setStyle = v => v === 'p' ? ch().setParagraph().run() : ch().setHeading({ level: +v[1] }).run()
  const add = k => setForm({ pos: null, data: readBlock(blank(k)) })
  const save = raw => {
    if (form.pos == null) ch().insertContent({ type: 'mdBlock', attrs: { raw } }).run()
    else editor.chain().focus().command(({ tr }) => { tr.setNodeMarkup(form.pos, undefined, { raw }); return true }).run()
    setForm(null)
  }
  const keys = e => { if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k' && !source) { e.preventDefault(); setLink(true) } }
  return <div ref={box} className={`rt ${invalid ? 'bad' : ''} ${source ? 'src' : ''}`} onKeyDown={keys}>
    <div className="rt-top"><div className="rt-bar" role="toolbar" aria-label="Formatting">
      {source ? <span className="rt-g rt-note"><Fa icon={faCode} />Source text, as it is stored for the website</span> : <>
      <span className="rt-g"><select aria-label="Text style" value={style} disabled={source} onChange={e => setStyle(e.target.value)}><option value="p">Paragraph</option><option value="h2">Heading</option><option value="h3">Subheading</option></select></span>
      <span className="rt-g"><B label="Bold" keys={MOD + 'B'} icon={faBold} on={is('bold')} disabled={source} onClick={() => ch().toggleBold().run()} /><B label="Italic" keys={MOD + 'I'} icon={faItalic} on={is('italic')} disabled={source} onClick={() => ch().toggleItalic().run()} /><B label="Link" keys={MOD + 'K'} icon={faLink} on={is('link')} disabled={source} onClick={() => setLink(v => !v)} /></span>
      <span className="rt-g"><B label="Bulleted list" icon={faListUl} on={is('bulletList')} disabled={source} onClick={() => ch().toggleBulletList().run()} /><B label="Numbered list" icon={faListOl} on={is('orderedList')} disabled={source} onClick={() => ch().toggleOrderedList().run()} /><B label="Highlighted note" icon={faQuoteLeft} on={is('blockquote')} disabled={source} onClick={() => ch().toggleBlockquote().run()} /></span>
      <span className="rt-g"><B label="Insert image" icon={faImage} disabled={source} onClick={() => add('image')} /><B label="Insert chart" icon={faChartBar} disabled={source} onClick={() => add('bars')} /><B label="Insert comparison" icon={faTableColumns} disabled={source} onClick={() => add('pair')} /><B label="Insert table" icon={faTable} disabled={source} onClick={() => add('table')} /></span>
      <span className="rt-g"><B label="Undo" keys={MOD + 'Z'} icon={faRotateLeft} disabled={source || !editor.can().undo()} onClick={() => ch().undo().run()} /><B label="Redo" keys={MOD + 'Shift+Z'} icon={faRotateRight} disabled={source || !editor.can().redo()} onClick={() => ch().redo().run()} /></span>
      </>}
      <span className="rt-g end"><button type="button" className={`rt-srcbtn ${source ? 'on' : ''}`} aria-pressed={source} onClick={() => { setSource(s => !s); setLink(false) }}><Fa icon={faCode} />{source ? 'Editor' : 'Source'}</button></span>
    </div>{link && !source && <LinkBox editor={editor} pages={pages} close={() => setLink(false)} />}</div>
    <div hidden={source}><EditorContent editor={editor} /></div>
    {source && <textarea className="rt-raw" aria-label="Source text" spellCheck rows={Math.min(30, Math.max(12, (value || '').split('\n').length + 2))} value={value || ''} onChange={e => onChange(e.target.value)} />}
    <div className="rt-foot"><span>{n.toLocaleString('en-GB')} {n === 1 ? 'word' : 'words'}<i />{mins} min read</span><span className="rt-keys">{source ? 'Empty line between blocks · ## heading · - list · > note · **bold** · *italic* · [text](/page)' : `${MOD}B bold · ${MOD}I italic · ${MOD}K link · Type ## for a heading, - for a list`}</span></div>
    {form && <BlockForm form={form} upload={upload} host={box.current?.closest('dialog')} close={() => { setForm(null); editor.commands.focus() }} save={save} />}
  </div>
}
