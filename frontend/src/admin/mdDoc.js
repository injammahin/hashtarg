// Converts the stored article text (see content/md.js) to an editor document and back.
// The text stays the stored format, so the public pages, the static search pages and older content keep working.
// Charts, comparisons, images and tables are kept as their exact text in a "block" node, so they come back unchanged.

const INLINE = /(\*\*[^*]+\*\*|\*[^*]+\*|\[[^\]]+\]\([^)\s]+\))/

// One line of text to editor text nodes. Links are kept even when the address is not allowed, so nothing is lost.
function inlineNodes(line) {
  const out = []
  for (const x of line.split(INLINE)) {
    if (!x) continue
    const a = x.match(/^\[([^\]]+)\]\(([^)\s]+)\)$/)
    if (a) out.push({ type: 'text', text: a[1], marks: [{ type: 'link', attrs: { href: a[2] } }] })
    else if (/^\*\*[^*]+\*\*$/.test(x)) out.push({ type: 'text', text: x.slice(2, -2), marks: [{ type: 'bold' }] })
    else if (/^\*[^*]+\*$/.test(x)) out.push({ type: 'text', text: x.slice(1, -1), marks: [{ type: 'italic' }] })
    else out.push({ type: 'text', text: x })
  }
  return out
}
// Several lines, joined by line breaks (the public page reads them as one paragraph).
const linesNodes = lines => lines.flatMap((l, i) => [...(i ? [{ type: 'hardBreak' }] : []), ...inlineNodes(l)])
const para = lines => { const content = linesNodes(lines); return content.length ? { type: 'paragraph', content } : { type: 'paragraph' } }
const item = t => ({ type: 'listItem', content: [para([t])] })

export const kindOf = raw => raw.startsWith('::bars ') ? 'bars' : raw.startsWith('::pair ') ? 'pair' : raw.startsWith('::image ') ? 'image' : 'table'

export function toDoc(text) {
  const content = []
  for (const raw of (text || '').replace(/\r/g, '').split(/\n\s*\n/)) {
    const b = raw.trim(), l = b.split('\n').map(x => x.trim())
    if (!b) continue
    if (b.startsWith('### ')) content.push({ type: 'heading', attrs: { level: 3 }, content: linesNodes(b.slice(4).split('\n')) })
    else if (b.startsWith('## ')) content.push({ type: 'heading', attrs: { level: 2 }, content: linesNodes(b.slice(3).split('\n')) })
    else if (b.startsWith('>')) content.push({ type: 'blockquote', content: [para(l.map(x => x.replace(/^>\s?/, '')))] })
    else if (l.every(x => x.startsWith('|')) || /^::(bars|pair|image) /.test(b)) content.push({ type: 'mdBlock', attrs: { raw: b } })
    else if (l.every(x => /^- /.test(x))) content.push({ type: 'bulletList', content: l.map(x => item(x.slice(2))) })
    else if (l.every(x => /^\d+\. /.test(x))) content.push({ type: 'orderedList', attrs: { start: parseInt(l[0], 10) || 1 }, content: l.map(x => item(x.replace(/^\d+\. /, ''))) })
    else content.push(para(l))
  }
  return { type: 'doc', content: content.length ? content : [{ type: 'paragraph' }] }
}

// Editor text nodes back to one or more lines.
const same = (a, b) => JSON.stringify(a || []) === JSON.stringify(b || [])
function inlineText(nodes = []) {
  const lines = [''], runs = []
  for (const n of nodes) {
    if (n.type === 'hardBreak') { runs.push(null); continue }
    if (n.type !== 'text') continue
    const marks = (n.marks || []).map(m => m.type === 'link' ? { type: 'link', attrs: { href: m.attrs?.href } } : { type: m.type }).filter(m => ['link', 'bold', 'italic'].includes(m.type)).sort((a, b) => a.type < b.type ? -1 : 1)
    const last = runs[runs.length - 1]
    if (last && same(last.marks, marks)) last.text += n.text; else runs.push({ text: n.text, marks })
  }
  for (const r of runs) {
    if (!r) { lines.push(''); continue }
    const has = t => r.marks.find(m => m.type === t), lk = has('link')
    // Spaces stay outside the markers, otherwise the public page would not read them as bold or italic.
    const [, pre, mid, post] = r.text.match(/^(\s*)([\s\S]*?)(\s*)$/)
    const wrap = !mid ? r.text : lk ? `${pre}[${mid.replace(/[\[\]]/g, '')}](${String(lk.attrs.href || '').replace(/\s/g, '%20')})${post}` : has('bold') ? `${pre}**${mid.replace(/\*/g, '')}**${post}` : has('italic') ? `${pre}*${mid.replace(/\*/g, '')}*${post}` : r.text
    lines[lines.length - 1] += wrap
  }
  return lines.map(x => x.trim())
}
// Every line of text inside a node, for content the format has no own form for (for example a list inside a quote).
const allLines = n => n.type === 'paragraph' || n.type === 'heading' ? inlineText(n.content) : (n.content || []).flatMap(allLines)

function block(n) {
  const lines = () => allLines(n).filter(Boolean)
  switch (n.type) {
    case 'heading': { const t = inlineText(n.content).join('\n').trim(); return t ? `${n.attrs?.level === 3 ? '###' : '##'} ${t}` : '' }
    case 'paragraph': return lines().join('\n')
    case 'blockquote': return lines().map(x => `> ${x}`).join('\n')
    case 'bulletList': return lines().map(x => `- ${x}`).join('\n')
    case 'orderedList': { const s = n.attrs?.start || 1; return lines().map((x, i) => `${s + i}. ${x}`).join('\n') }
    case 'mdBlock': return (n.attrs?.raw || '').trim()
    default: return lines().join('\n')
  }
}
export const toText = doc => (doc.content || []).map(block).filter(Boolean).join('\n\n')

// Raw text of the special blocks, to and from the small forms in the editor.
const cells = l => l.replace(/^\||\|$/g, '').split('|').map(x => x.trim())
const clean = s => String(s ?? '').replace(/[|\n\r]/g, ' ').replace(/\s+/g, ' ').trim()
export function readBlock(raw) {
  const k = kindOf(raw)
  if (k === 'bars') { const [t, ...r] = cells(raw.slice(7)); return { k, t, rows: r.map(x => { const m = x.match(/^(.*?)\s+(-?[\d.,]+)(\*)?$/); return m ? { n: m[1], v: m[2], hot: !!m[3] } : { n: x, v: '', hot: false } }) } }
  if (k === 'pair') return { k, l: cells(raw.slice(7)).map(x => { const i = x.indexOf(':'); return i < 0 ? { h: '', t: x } : { h: x.slice(0, i).trim(), t: x.slice(i + 1).trim() } }) }
  if (k === 'image') { const [src, cap] = cells(raw.slice(8)); return { k, src: src || '', cap: cap || '' } }
  return { k, rows: raw.split('\n').map(x => cells(x.trim())) }
}
export function writeBlock(d) {
  if (d.k === 'bars') return `::bars ${clean(d.t) || 'Chart'} | ${d.rows.filter(r => clean(r.n) && clean(r.v) !== '' && !isNaN(parseFloat(String(r.v).replace(/,/g, '')))).map(r => `${clean(r.n)} ${clean(r.v)}${r.hot ? '*' : ''}`).join(' | ')}`
  if (d.k === 'pair') return `::pair ${d.l.map(x => `${clean(x.h).replace(/:/g, '') || 'Note'}: ${clean(x.t)}`).join(' | ')}`
  if (d.k === 'image') return `::image ${clean(d.src)}${clean(d.cap) ? ` | ${clean(d.cap)}` : ''}`
  const w = Math.max(...d.rows.map(r => r.length))
  return d.rows.filter(r => r.some(c => clean(c))).map(r => `| ${Array.from({ length: w }, (_, i) => clean(r[i])).join(' | ')} |`).join('\n')
}
export const blank = k => ({
  bars: '::bars Chart title | First item 40 | Second item 90*',
  pair: '::pair Avoid: What to avoid | Prefer: What to do instead',
  image: '::image ',
  table: '| Heading | Heading |\n| Text | Text |',
})[k]

// Plain words, for the word count.
export const words = text => (text || '').replace(/\*\*|\*|::\w+|[#>|]/g, ' ').replace(/\[([^\]]+)\]\([^)]+\)/g, '$1').split(/\s+/).filter(w => /\w/.test(w)).length
