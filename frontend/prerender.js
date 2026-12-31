// Build step for search engines: writes a real HTML page for every address, plus the sitemap, robots file, article feed and 404 page.
import fs from 'node:fs'
import path from 'node:path'
import defaults from './src/content/defaults.js'
import { SITE, slugOf, postHtml, listHtml, htmlOf, setPublished, escape as esc } from './src/content/md.js'
const c0slugs = (all, today) => all.posts.filter(x => x.d <= today).map(x => x.slug)
import { metaFor, pairs, subsOf, workFor, readsFor, topicsFor } from './src/content/seo.js'

const file = i => /^(\/|https?:)/.test(i) ? i : `/work/${i}.webp`, full = i => /^\//.test(i) ? SITE + i : i

// The current content from the database. Without the API the original content is used, and the build says so.
async function content(env) {
  const api = (env.VITE_API_URL || 'http://127.0.0.1:8000').replace(/\/+$/, '') + '/api/content?full=1' // with the article texts
  try {
    const r = await fetch(api, { headers: { Accept: 'application/json' }, signal: AbortSignal.timeout(8000) }), d = r.ok && await r.json()
    if (!d.services?.length) throw new Error('unexpected answer')
    return Object.fromEntries(Object.entries(defaults).map(([k, v]) => [k, !d[k] ? v : Array.isArray(v) ? d[k] : { ...v, ...d[k] }]))
  } catch (e) { console.warn(`\nThe static pages use the ORIGINAL content, because ${api} did not answer (${e.message}). Start the backend and build again to include admin edits.\n`); return defaults }
}

function pagesFor(c) {
  const { pages: p, services, posts, work, servicePage: t } = c
  const a = (h, t) => `<a href="${h}">${esc(t)}</a>`, ul = l => `<ul>${l.map(x => `<li>${x}</li>`).join('')}</ul>`
  const faq = l => pairs(l).length ? `<h2>${esc(c.home.faq)}</h2>${pairs(l).map(f => `<h3>${esc(f.q)}</h3><p>${esc(f.a)}</p>`).join('')}` : ''
  const pic = w => `<img src="${file(w.img)}" alt="${esc(`${w.t}, ${w.d}, made in ${w.c}`)}" width="1300" height="1040" loading="lazy">`
  const act = `<p>${a('/get-a-quote/', c.site.quote)} ${a('/book/', c.site.book)}</p>`
  const subs = subsOf(c), kidsOf = s => subs.filter(x => x.parent === s)
  const svcList = ul(services.map(s => `${a(s.path + '/', s.title)}: ${esc(s.text)}${kidsOf(s).length ? ul(kidsOf(s).map(x => a(x.path + '/', x.title))) : ''}`)), postList = l => ul(l.map(x => a(`/blog/${slugOf(x)}/`, x.t)))
  const how = `<h2>${esc(p.process)}</h2>${ul(c.steps.map(s => `<b>${esc(s.t)}.</b> ${esc(s.d)}`))}`
  const top = `<nav>${[['/', c.site.copyright], ['/services/', c.site.navServices], ['/portfolio/', c.site.navPortfolio], ['/about/', c.site.navAbout], ['/blog/', c.site.navBlog], ['/contact/', c.site.navContact]].map(x => a(...x)).join(' ')}</nav>`
  const end = `<footer><p>${esc(c.site.footer)}</p>${a('mailto:' + c.site.email, c.site.email)} ${a('/privacy-policy/', c.site.privacyLink)} ${a('/terms-and-conditions/', c.site.termsLink)}${c.site.creditName ? `<p>${esc(c.site.creditText)} ${c.site.creditUrl ? a(c.site.creditUrl, c.site.creditName) : esc(c.site.creditName)}</p>` : ''}</footer>`
  const main = (h1, text, body) => `${top}<main><h1>${esc(h1)}</h1><p>${esc(text)}</p>${body}</main>${end}`

  // The text of each page. It mirrors what visitors see once the page has loaded.
  const BODY = {
    '/': main(c.hero.h1 || c.hero.title, c.cta.text, `${act}<h2>${esc(c.home.services)}</h2>${svcList}<h2>${esc(c.home.work)}</h2>${(work.some(w => w.before) ? work.filter(w => w.before).slice(0, 7) : work.slice(0, 6)).map(pic).join('')}${how}${faq(c.seo.faq)}<h2>Articles</h2>${postList(posts)}`),
    '/services/': main(p.services, p.servicesText, svcList + how + act),
    '/portfolio/': main(p.portfolio, p.portfolioText, work.map(w => `<h2>${esc(w.t)}</h2><p>${esc(w.d)}, ${esc(w.c)}</p>${pic(w)}`).join('') + act),
    '/about/': main(c.about.title, c.about.text, `<h2>${esc(c.about.heading)}</h2>${htmlOf(c.about.body)}${how}${act}`),
    '/contact/': main(p.contact, p.contactText, `<p>${a('mailto:' + c.site.email, c.site.email)}</p>${act}`),
    '/get-a-quote/': main(p.quote, p.quoteText, svcList), '/book/': main(p.book, p.bookText, svcList),
    '/privacy-policy/': main(c.legal.privacyTitle, c.legal.updatedLabel.replaceAll('{date}', c.legal.updated), htmlOf(c.legal.privacy)),
    '/terms-and-conditions/': main(c.legal.termsTitle, c.legal.updatedLabel.replaceAll('{date}', c.legal.updated), htmlOf(c.legal.terms)),
  }
  const howOf = s => s.steps?.length ? `<h2>${esc(p.process)}</h2>${ul(s.steps.map(x => `<b>${esc(x.slice(0, x.indexOf(':')))}.</b> ${esc(x.slice(x.indexOf(':') + 1).trim())}`))}` : how
  for (const s of services) BODY[s.path + '/'] = main(s.heading || s.title, s.text, `${act}${s.deliver?.length ? `<h2>${esc((t.deliver || '').replaceAll('{service}', s.cat))}</h2>${ul(s.deliver.map(esc))}` : ''}${s.time ? `<p>${esc(t.time)}: ${esc(s.time)}</p>` : ''}${s.price ? `<p>${esc(t.price)}: ${esc(s.price)}</p>` : ''}${s.about ? `<h2>${esc((t.about || '').replaceAll('{service}', s.cat))}</h2>${htmlOf(s.about)}` : ''}<h2>${esc(t.included)}</h2>${ul(s.points.map(esc))}<h2>${esc(t.apps)}</h2>${ul(s.fit.map(esc))}<h2>${esc(t.work.replaceAll('{service}', s.cat))}</h2>${work.filter(w => w.c === s.cat).map(pic).join('')}${howOf(s)}${kidsOf(s).length ? `<h2>${esc((t.special || '').replaceAll('{service}', s.cat))}</h2>${ul(kidsOf(s).map(x => `${a(x.path + '/', x.title)}: ${esc(x.text)}`))}` : ''}${faq(s.faq)}<h2>${esc(t.others)}</h2>${ul(services.filter(o => o !== s && !!o.own === !!s.own).map(o => a(o.path + '/', o.heading || o.title)))}<h2>${esc(t.related)}</h2>${postList(posts.filter(x => x.svc === s.cat))}`)
  // Specialist pages: the full guide, what is included, projects, questions and links to the main service and the other specialist pages.
  for (const s of subs) BODY[s.path + '/'] = main(s.heading || s.title, s.text, `${act}<p>${a(s.parent.path + '/', s.parent.title)}</p>${s.about ? htmlOf(s.about) : ''}<h2>${esc(t.included)}</h2>${ul(s.points.map(esc))}<h2>${esc(t.apps)}</h2>${ul(s.fit.map(esc))}${s.deliver?.length ? `<h2>${esc((t.deliver || '').replaceAll('{service}', s.title))}</h2>${ul(s.deliver.map(esc))}` : ''}${s.time ? `<p>${esc(t.time)}: ${esc(s.time)}</p>` : ''}${s.price ? `<p>${esc(t.price)}: ${esc(s.price)}</p>` : ''}<h2>${esc(t.work.replaceAll('{service}', s.title))}</h2>${workFor(s, work).slice(0, 4).map(pic).join('')}${how}${faq(s.faq)}<h2>${esc(t.others)}</h2>${ul([s.parent, ...subs.filter(o => o !== s)].map(o => a(o.path + '/', o.sub ? o.title : o.heading || o.title)))}<h2>${esc(t.related)}</h2>${postList(readsFor(s, posts))}`)
  return { BODY, main, svcList }
}

let env = {}
export default () => ({ name: 'hashtarg-prerender', apply: 'build', configResolved(x) { env = x.env }, async closeBundle() {
  // Articles dated in the future are drafts: they get a page, a sitemap entry and a feed item on their date (the server rebuilds daily).
  const all = await content(env), today = new Date().toISOString().slice(0, 10), c = { ...all, posts: all.posts.filter(x => x.d <= today) }, _ = setPublished(c0slugs(all, today)), { pages: p, services, posts, work } = c, { BODY, main, svcList } = pagesFor(c)
  const sub = u => subsOf(c).find(x => x.path + '/' === u)
  // Under each article: portfolio examples and the service pages it leads to.
  const topicHtml = x => { const t = topicsFor(x, c), b = c.blogPage, s = t[0]; return s ? `<aside><h2>${esc(b.tops)}</h2><ul>${t.map(o => `<li><a href="${o.path}/">${esc(o.sub ? o.title : o.heading || o.title)}</a>: ${esc(o.text)}</li>`).join('')}</ul><h2>${esc(b.showcase)}</h2>${workFor(s, work).slice(0, 2).map(w => `<a href="${s.path}/"><img src="${file(w.img)}" alt="${esc(`${w.t}, ${w.d}`)}" width="1300" height="1040" loading="lazy"></a>`).join('')}<p><a href="/get-a-quote/">${esc(c.site.quote)}</a></p></aside>` : '' }
  const out = path.resolve('dist'), base = fs.readFileSync(out + '/index.html', 'utf8'), write = (f, t) => fs.writeFileSync(out + f, t)
  const css = fs.readdirSync(out + '/assets').filter(f => /^Blog-.*\.css$/.test(f)).map(f => `<link rel="stylesheet" href="/assets/${f}">`).join('')
  const check = [['google-site-verification', env.VITE_GOOGLE_VERIFY], ['msvalidate.01', env.VITE_BING_VERIFY]].filter(x => x[1]).map(([n, v]) => `<meta name="${n}" content="${esc(v)}">`).join('')
  // Hidden only while scripts are running, so the plain text never flashes before the designed page.
  const quiet = '<style>.js .plain{visibility:hidden}</style><script>document.documentElement.className="js"</script>'
  const html = (title, text, head, body) => base.replace(/<title>.*?<\/title>/s, () => `<title>${esc(title)}</title>`).replace(/(<meta name="description" content=")[^"]*/, (_, x) => x + esc(text)).replace('</head>', () => head + '</head>').replace('<div id="root"></div>', () => `<div id="root">${body}</div>`)
  const page = (url, body, blog) => {
    const m = metaFor(url, c), og = (k, v) => `<meta property="og:${k}" content="${esc(v)}">`, own = /^\//.test(m.img || '')
    const head = `<link rel="canonical" href="${SITE + url}">${og('type', m.type || 'website')}${og('site_name', 'Hashtarg')}${og('locale', 'en_US')}${['en_GB', 'en_CA', 'en_AU'].map(l => og('locale:alternate', l)).join('')}<link rel="alternate" hreflang="en" href="${SITE + url}"><link rel="alternate" hreflang="x-default" href="${SITE + url}">${og('title', m.title)}${og('description', m.text)}${og('url', SITE + url)}${og('image', SITE + (own ? m.img : '/og.jpg'))}${own ? '' : og('image:width', 1200) + og('image:height', 630)}<meta name="twitter:card" content="summary_large_image"><meta name="twitter:site" content="@_hashtarg_">${m.date ? `<meta property="article:published_time" content="${m.date}">` : ''}${check}${blog ? css : quiet}<script type="application/ld+json">${JSON.stringify(m.ld).replace(/</g, '\\u003c')}</script>`
    fs.mkdirSync(out + url, { recursive: true }); write(url + 'index.html', html(m.title, m.text, head, blog ? body : `<div class="plain">${body}</div>`))
    return { url, date: m.date, imgs: own ? [m.img] : url === '/portfolio/' ? work.map(w => file(w.img)) : (sub(url) ? workFor(sub(url), work).slice(0, 4) : work.filter(w => services.some(s => s.path + '/' === url && s.cat === w.c))).map(w => file(w.img)) }
  }
  const done = [...Object.entries(BODY).filter(x => x[0] !== '/').map(([u, b]) => page(u, b)), page('/blog/', listHtml(posts, p)), ...posts.map(x => page(`/blog/${slugOf(x)}/`, postHtml(x, c.blogPage) + topicHtml(x) + `<script type="application/json" id="post-data">${JSON.stringify(x).replace(/</g, '\\u003c')}</script>`)), page('/', BODY['/'])]
  write('/404.html', html(c.seo.notFound, c.labels.lostText, '<meta name="robots" content="noindex">' + quiet, `<div class="plain">${main(c.labels.lost, c.labels.lostText, svcList)}</div>`))
  write('/sitemap.xml', `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:image="http://www.google.com/schemas/sitemap-image/1.1">\n${done.reverse().map(d => `<url><loc>${SITE + d.url}</loc>${d.date ? `<lastmod>${d.date}</lastmod>` : ''}${d.imgs.map(i => `<image:image><image:loc>${full(i)}</image:loc></image:image>`).join('')}</url>`).join('\n')}\n</urlset>\n`)
  write('/robots.txt', `User-agent: *\nDisallow: /admin\n\nSitemap: ${SITE}/sitemap.xml\n`)
  write('/feed.xml', `<?xml version="1.0" encoding="UTF-8"?>\n<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom"><channel><title>Hashtarg blog</title><link>${SITE}/blog/</link><description>${esc(p.blogText)}</description><language>en-us</language><atom:link href="${SITE}/feed.xml" rel="self" type="application/rss+xml"/>\n${posts.map(x => `<item><title>${esc(x.t)}</title><link>${SITE}/blog/${slugOf(x)}/</link><guid>${SITE}/blog/${slugOf(x)}/</guid><pubDate>${new Date(x.d + 'T09:00:00Z').toUTCString()}</pubDate><description>${esc(x.s)}</description></item>`).join('\n')}\n</channel></rss>\n`)
  write('/llms.txt', `# Hashtarg\n\n> ${c.seo.homeText}\n\n## Services\n\n${[...services, ...subsOf(c)].map(s => `- [${s.title}](${SITE + s.path}/): ${s.text}`).join('\n')}\n\n## Articles\n\n${posts.map(x => `- [${x.t}](${SITE}/blog/${slugOf(x)}/): ${x.s}`).join('\n')}\n\n## Contact\n\n- [${c.site.quote}](${SITE}/get-a-quote/)\n- [${c.site.book}](${SITE}/book/)\n- ${c.site.email}\n`)
} })
