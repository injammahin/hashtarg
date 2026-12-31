// Small article parser, shared by the blog pages and the build step that writes static HTML for search engines.
// Website pages end with a slash, as in the sitemap, so links never pass through a redirect.
const slash = h => h.replace(/^(\/[^?#.]*[^/?#.])(?=[?#]|$)/, '$1/')
export const slugify = s => (s || '').toLowerCase().normalize('NFKD').replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '')
export const slugOf = p => p.slug || slugify(p.t)
export const minutes = p => Math.max(1, Math.round((p.body ? [p.s, p.body, ...(p.faq || [])].join(' ').split(/\s+/).length : p.w || 0) / 200)) // w: word count sent while the text is not loaded
export const month = d => { const t = new Date(d + 'T12:00:00'); return isNaN(t) ? '' : t.toLocaleDateString('en-US', { month: 'long', year: 'numeric' }) }
export const faqs = p => (p.faq || []).map(x => { const i = x.indexOf('|'); return i < 0 ? null : { q: x.slice(0, i).trim(), a: x.slice(i + 1).trim() } }).filter(Boolean)

const cells = l => l.replace(/^\||\|$/g, '').split('|').map(x => x.trim())
export function parse(text) {
  const out = []
  for (const raw of (text || '').replace(/\r/g, '').split(/\n\s*\n/)) {
    const b = raw.trim(), l = b.split('\n').map(x => x.trim())
    if (!b) continue
    if (b.startsWith('### ')) out.push({ k: 'h3', t: b.slice(4) })
    else if (b.startsWith('## ')) out.push({ k: 'h2', t: b.slice(3), id: slugify(b.slice(3)) })
    else if (b.startsWith('>')) out.push({ k: 'note', t: l.map(x => x.replace(/^>\s?/, '')).join(' ') })
    else if (l.every(x => x.startsWith('|'))) out.push({ k: 'table', rows: l.map(cells) })
    else if (l.every(x => /^- /.test(x))) out.push({ k: 'ul', l: l.map(x => x.slice(2)) })
    else if (l.every(x => /^\d+\. /.test(x))) out.push({ k: 'ol', l: l.map(x => x.replace(/^\d+\. /, '')) })
    else if (b.startsWith('::bars ')) {
      const [t, ...r] = cells(b.slice(7))
      out.push({ k: 'bars', t, l: r.map(x => { const m = x.match(/^(.*?)\s+(-?[\d.,]+)(\*)?$/); return m && { n: m[1], v: parseFloat(m[2].replace(/,/g, '')), hot: !!m[3] } }).filter(Boolean) })
    } else if (b.startsWith('::pair ')) out.push({ k: 'pair', l: cells(b.slice(7)).map(x => { const i = x.indexOf(':'); return { h: x.slice(0, i), t: x.slice(i + 1).trim() } }) })
    else if (b.startsWith('::image ')) { const [src, cap] = cells(b.slice(8)); out.push({ k: 'image', src, cap }) }
    else out.push({ k: 'p', t: l.join(' ') })
  }
  return out
}
// Splits a line into plain, bold, italic and link parts.
// Links to articles that are not published (yet) are shown as plain text. Set from the list of published articles.
let published = null
export const setPublished = slugs => { published = new Set(slugs) }
export const inline = t => t.split(/(\*\*[^*]+\*\*|\*[^*]+\*|\[[^\]]+\]\([^)\s]+\))/).filter(Boolean).map(x => {
  const a = x.match(/^\[([^\]]+)\]\(([^)\s]+)\)$/)
  if (a) return /^(\/|https?:|mailto:)/.test(a[2]) && !(published && /^\/blog\/[\w-]+\/?$/.test(a[2]) && !published.has(a[2].split('/')[2])) ? { k: 'a', t: a[1], h: slash(a[2]) } : { t: a[1] }
  return x.startsWith('**') ? { k: 'b', t: x.slice(2, -2) } : /^\*[^*]+\*$/.test(x) ? { k: 'i', t: x.slice(1, -1) } : { t: x }
})

export const SITE = 'https://hashtarg.com'
export const schema = p => {
  const url = `${SITE}/blog/${slugOf(p)}/`, f = faqs(p), org = { '@type': 'Organization', name: 'Hashtarg', url: SITE, logo: { '@type': 'ImageObject', url: SITE + '/logo.png' } }
  return { '@context': 'https://schema.org', '@graph': [
    { '@type': 'BlogPosting', headline: p.t, description: p.s, datePublished: p.d, ...(/^\//.test(p.img || '') ? { image: SITE + p.img } : {}), articleSection: p.c, mainEntityOfPage: url, inLanguage: 'en-US', author: org, publisher: org },
    { '@type': 'BreadcrumbList', itemListElement: [['Home', '/'], ['Blog', '/blog/'], [p.t, `/blog/${slugOf(p)}/`]].map(([name, u], i) => ({ '@type': 'ListItem', position: i + 1, name, item: SITE + u })) },
    ...(f.length ? [{ '@type': 'FAQPage', mainEntity: f.map(x => ({ '@type': 'Question', name: x.q, acceptedAnswer: { '@type': 'Answer', text: x.a } })) }] : []),
  ] }
}

const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c])
const inl = t => inline(t).map(x => x.k === 'a' ? `<a href="${esc(x.h)}">${esc(x.t)}</a>` : x.k ? `<${x.k}>${esc(x.t)}</${x.k}>` : esc(x.t)).join('')
const one = b => ({
  h2: () => `<h2 id="${b.id}">${inl(b.t)}</h2>`, h3: () => `<h3>${inl(b.t)}</h3>`, p: () => `<p>${inl(b.t)}</p>`, note: () => `<blockquote>${inl(b.t)}</blockquote>`,
  ul: () => `<ul>${b.l.map(x => `<li>${inl(x)}</li>`).join('')}</ul>`, ol: () => `<ol>${b.l.map(x => `<li>${inl(x)}</li>`).join('')}</ol>`,
  table: () => `<table>${b.rows.map((r, i) => `<tr>${r.map(c => i ? `<td>${inl(c)}</td>` : `<th>${inl(c)}</th>`).join('')}</tr>`).join('')}</table>`,
  bars: () => `<p><b>${esc(b.t)}</b>: ${b.l.map(x => `${esc(x.n)} ${x.v}`).join(', ')}</p>`, pair: () => b.l.map(x => `<p><b>${esc(x.h)}:</b> ${inl(x.t)}</p>`).join(''),
  image: () => b.cap ? `<p>${esc(b.cap)}</p>` : '',
})[b.k]()
export const postHtml = (p, t = { home: 'Home', blog: 'Blog', key: 'Key points', faq: 'Frequently asked questions' }) => `<main class="wrap post-static"><nav><a href="/">${esc(t.home)}</a> / <a href="/blog/">${esc(t.blog)}</a></nav><article><h1>${esc(p.t)}</h1><p>${esc(p.s)}</p><p>${esc(p.c)} · ${month(p.d)}</p><h2>${esc(t.key)}</h2><ul>${(p.key || []).map(x => `<li>${esc(x)}</li>`).join('')}</ul>${parse(p.body).map(one).join('')}${faqs(p).length ? `<h2>${esc(t.faq)}</h2>${faqs(p).map(f => `<h3>${esc(f.q)}</h3><p>${esc(f.a)}</p>`).join('')}` : ''}</article></main>`
export const listHtml = (posts, pages) => `<main class="wrap post-static"><h1>${esc(pages.blog)}</h1><p>${esc(pages.blogText)}</p>${posts.map(p => `<article><h2><a href="/blog/${slugOf(p)}/">${esc(p.t)}</a></h2><p>${esc(p.s)}</p></article>`).join('')}</main>`
export const escape = esc
export const htmlOf = text => parse(text).map(one).join('')
