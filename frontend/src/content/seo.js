// Search titles, descriptions and structured data. Used by the pages in the browser and by the build step that writes static HTML.
import { SITE, slugOf, schema } from './md.js'

// Editable in Admin > Search engines. Titles: about 60 characters. Descriptions: about 155 characters.
export const seo = {
  home: 'From Raw Data to Boardroom Deck | Hashtarg', homeText: 'One team for the analysis, the story and the slides: PowerPoint, Google Slides, Excel and Power BI, plus custom web portals. Request a quote.',
  services: 'Presentation, Data Analysis and Web Portal Services | Hashtarg', servicesText: 'Raw data to boardroom deck, PowerPoint and Google Slides design, Excel and Power BI analysis, and custom web portals. Use them separately or together.',
  portfolio: 'Presentation and Dashboard Design Portfolio | Hashtarg', portfolioText: 'See pitch decks, company presentations, Excel dashboards and Power BI reports designed for finance, consulting, education and retail clients.',
  about: 'About Hashtarg | Data and Presentation Agency', aboutText: 'Founded in 2022, Hashtarg is a data and presentation agency. 750+ projects delivered, with the analysis, the story and the slides from one team.',
  contact: 'Contact Hashtarg | Presentation and Dashboard Projects', contactText: 'Discuss a presentation, Excel or Power BI project with Hashtarg. Send your enquiry or book a free 30-minute consultation.',
  quote: 'Get a Presentation or Dashboard Quote | Hashtarg', quoteText: 'Request a quote for PowerPoint, Google Slides, Excel or Power BI work. Answer a few short questions and receive a clear scope, timeline and price.',
  book: 'Book a Free 30-Minute Consultation | Hashtarg', bookText: 'Choose a time for a free 30-minute consultation about your presentation, Excel or Power BI project. Meet by Google Meet, Zoom or WhatsApp.',
  privacy: 'Privacy Policy | Hashtarg', privacyText: 'How Hashtarg collects, uses and protects the personal information and project files you share with us.',
  terms: 'Terms and Conditions | Hashtarg', termsText: 'The terms for Hashtarg presentation design and data analysis services: quotations, payment, revisions, ownership and confidentiality.',
  notFound: 'Page not found | Hashtarg',
  blog: 'Presentation Design, Excel and Power BI Blog | Hashtarg', blogText: 'Practical guides to presentation design, pitch decks, Excel, Power BI, dashboards and data storytelling, written by the Hashtarg team.',
  faq: [
    'How long does a project take? | Most projects are delivered within 48 to 72 hours, and we confirm your timeline before we start. Three rounds of revisions are included.',
    'What do I need to send to get started? | Your content or data in its current state, any brand files, the date you need the result, and a short note about the audience. We advise on anything that is missing.',
    'Is the consultation really free? | Yes. The initial 30-minute consultation is free of charge, and you are not obliged to place an order afterwards.',
    'Do you work with clients in other countries? | Yes. We work remotely with businesses worldwide and meet by Google Meet, Zoom or WhatsApp. Booking times are shown in your own time zone.',
    'Can you follow our brand guidelines? | Yes. Send your logo, colours, fonts and any existing template, and we design within them.',
  ],
}

// Added to each service. Editable in Admin > Services.
export const serviceSeo = {
  '/raw-data-to-boardroom-deck': { seoT: 'Raw Data to Boardroom Deck: Analysis and Design | Hashtarg', seoD: 'One team cleans and analyses your data, builds the story and designs a boardroom-ready deck. Most projects delivered within 48 to 72 hours.', faq: [
    'Why use one team for the data and the design? | The numbers do not have to survive a handover. The people who analyse your data also build the story and design the slides, so nothing is lost or explained twice.',
    'What do I need to send? | Your data in its current form, the goal of the presentation, the audience and any brand files.',
    'How long does it take? | Most projects are delivered within 48 to 72 hours. We confirm your timeline before we start.',
    'Are revisions included? | Yes. Three rounds of revisions are included.',
    'What formats can I send my data in? | Excel, CSV, Google Sheets, database exports or PDF reports. If your data is spread across several files, send them all and we will combine them.',
    'Do you check the accuracy of the figures? | Yes. We check totals, gaps and inconsistencies before the analysis and flag anything that needs your confirmation.',
    'Can the deck follow our brand guidelines? | Yes. Send your logo, colours, fonts or template and the deck will match them.'] },
  '/custom-web-portals': { seoT: 'Custom Web Portals for Your Business Data | Hashtarg', seoD: 'Secure, branded web portals connected to your database, with filters, one-click export and access levels. Optional AI chat assistant. Request a quote.', faq: [
    'What is a custom web portal? | A secure website for your team, connected to your own database. Users sign in, choose a date range and filters, and see the figures that matter to them.',
    'Which figures will the portal show? | We agree the metrics with you before we build, so the portal answers the questions your team actually asks.',
    'Can different people see different data? | Yes. Logins have access levels, so each person sees what their role allows.',
    'Can we export the data? | Yes. Data can be exported with one click.',
    'What is the AI Chat Assistant? | An optional extra. Users ask questions in plain English and get quick answers from their own data, inside the portal. It is added as a later phase if you want it.',
    'Do you host and maintain the portal? | Yes. After launch we provide training, hosting and maintenance.',
    'How long does a portal take to build? | It depends on the number of screens, users and data sources. You receive a timeline after the discovery stage.'] },
  '/powerpoint-presentation': { seoT: 'PowerPoint Presentation Design Services | Hashtarg', seoD: 'Custom PowerPoint presentation design for pitch decks, company profiles, sales and conference presentations. On brand and ready to present. Get a quote.', faq: [
    'Can you redesign an existing PowerPoint presentation? | Yes. Send the current file and tell us who the audience is. We review the structure as well as the design.',
    'Can you work with our company template? | Yes. We can design within your template and brand guidelines, or propose a new design where none exists.',
    'What do I need to provide? | Your draft slides or notes, brand files, the presentation date and the decision you want from the audience.',
    'How is the price calculated? | It depends on the number of slides, how complete the content is and the deadline. You receive a quotation before work begins.',
    'How many slides can you design? | Any number, from a short pitch to a full company profile. The slide count is confirmed in your quotation.',
    'Do you improve the wording as well? | Yes. We tighten and restructure the text so each slide carries one clear message.',
    'Will I receive an editable file? | Yes. You receive a fully editable .pptx file, and a PDF if you need one.'] },
  '/google-slides-presentation': { seoT: 'Google Slides Presentation Design Services | Hashtarg', seoD: 'Google Slides design for corporate templates, training materials, proposals and workshops. Fully editable, easy to share and consistent with your brand.', faq: [
    'Will my team be able to edit the slides? | Yes. The presentation is fully editable and can be shared through Google Drive.',
    'Can you convert a PowerPoint file to Google Slides? | Yes. Some fonts, animations and effects behave differently in Google Slides, so we adjust the design where needed.',
    'Do you create reusable Google Slides templates? | Yes. We design corporate templates with layouts your team can use for future presentations.',
    'Should I choose Google Slides or PowerPoint? | Google Slides suits teams that edit together online. PowerPoint offers more control over design and works better offline. We can advise during the consultation.',
    'How will I receive the presentation? | We share it to your Google account, so it appears in your Drive with full editing rights.',
    'Can several people edit the presentation at once? | Yes. Your whole team can edit and comment at the same time.',
    'Which fonts and images do you use? | Google Fonts and licensed or free-to-use images, so the presentation displays correctly for everyone.'] },
  '/data-analysis-excel': { seoT: 'Excel Data Analysis and Dashboard Services | Hashtarg', seoD: 'Excel data cleaning, analysis and custom dashboards with pivot tables, formulas and clear charts. For sales, finance, surveys and monthly reports.', faq: [
    'Can you clean and organise messy Excel data? | Yes. We correct duplicates, gaps and inconsistent entries before any analysis begins.',
    'Will I be able to update the dashboard myself? | Yes. Workbooks are designed for confident use by non-technical teams.',
    'How is my data handled? | Your files are used only to deliver your project. Please remove personal information that is not needed before you send them. Our privacy policy explains more.',
    'Do I need Excel or Power BI? | Excel suits smaller data sets and teams that work in spreadsheets. Power BI suits live data and interactive reports for many readers. We recommend one after reviewing your needs.',
    'Which version of Excel do I need? | Microsoft 365 or Excel 2019 and later work best. Tell us your version and we will build for it.',
    'Can you automate a monthly report? | Yes. We can set up the workbook so new data updates the dashboard with little manual work.',
    'Do you use macros? | Only when they are needed. Most dashboards use formulas, pivot tables and slicers, which are easier to maintain.'] },
  '/data-analysis-power-bi': { seoT: 'Power BI Dashboard and Report Services | Hashtarg', seoD: 'Interactive Power BI dashboards and reports with filters, drill-down and live data connections. Clear KPI reporting for executives and teams. Get a quote.', faq: [
    'Which data sources can Power BI connect to? | Power BI connects to Excel files, databases and many cloud services. Tell us where your data is kept and we will confirm the best approach.',
    'Can you improve an existing Power BI report? | Yes. We can review the layout, visuals and structure of a current report and redesign it.',
    'Do I need a Power BI licence? | Power BI Desktop is free to use. Sharing reports with colleagues usually requires a paid Microsoft licence. We can explain the options for your team.',
    'How long does a Power BI dashboard take? | It depends on the number of pages, the data sources and the condition of the data. Your quotation includes a timeline.',
    'Can the report refresh automatically? | Yes. Once published to the Power BI Service, reports can refresh on a schedule from supported data sources.',
    'Can you publish the report to our workspace? | Yes. We can publish it for you or guide your team through it.',
    'Will the report work on phones? | Yes. We can add mobile layouts so the key pages read well on a phone.'] },
}

// Specialist pages as full page objects: each sits under its main service and borrows its icon, label and kind.
export const subsOf = c => (c.subs || []).map(x => {
  const p = c.services.find(s => s.cat.toLowerCase() === String(x.svc || '').toLowerCase())
  return p && x.slug && { ...x, sub: true, parent: p, path: `${p.path}/${x.slug}`, cat: p.cat, label: x.title, icon: p.icon, own: p.own, word: x.title }
}).filter(Boolean)

// Projects for a page: a specialist page first shows projects matching its keywords (before = redesigns), then its main service's.
export function workFor(s, work) {
  if (!s.sub) return work.filter(w => w.c === s.cat)
  const deck = /deck|point|slide/i, kind = deck.test(s.cat), words = String(s.match || '').split(',').map(x => x.trim()).filter(Boolean)
  const hit = w => words.some(k => k.toLowerCase() === 'before' ? !!w.before : new RegExp(`\\b${k.replace(/[^\w ]/g, '')}\\b`, 'i').test(`${w.t} ${w.d}`))
  const pool = work.filter(w => deck.test(w.c) === kind && !/portal/i.test(w.c))
  return [...pool.filter(hit), ...pool.filter(w => !hit(w) && w.c === s.cat)]
}
export const readsFor = (s, posts) => { const l = (s.reads || []).map(r => posts.find(x => slugOf(x) === r)).filter(Boolean); return l.length ? l : posts.filter(x => x.svc === s.cat) }

const KEY = { '': 'home', '/services': 'services', '/portfolio': 'portfolio', '/about': 'about', '/contact': 'contact', '/get-a-quote': 'quote', '/book': 'book', '/blog': 'blog' }
export const pairs = l => (l || []).map(x => { const i = x.indexOf('|'); return i < 0 ? null : { q: x.slice(0, i).trim(), a: x.slice(i + 1).trim() } }).filter(Boolean)
const ORG = SITE + '/#organization'
const faqLd = l => l.length ? [{ '@type': 'FAQPage', mainEntity: l.map(f => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a } })) }] : []
const crumbs = l => ({ '@type': 'BreadcrumbList', itemListElement: [['Home', '/'], ...l].map(([name, u], i) => ({ '@type': 'ListItem', position: i + 1, name, item: SITE + u })) })
const org = c => ({ '@type': 'Organization', '@id': ORG, name: 'Hashtarg', url: SITE + '/', logo: SITE + '/logo.png', image: SITE + '/og.jpg', email: c.site.email, foundingDate: '2022', description: c.seo.homeText, areaServed: 'Worldwide', knowsAbout: c.services.map(s => s.title), sameAs: ['linkedin', 'instagram', 'facebook', 'x'].map(k => c.site[k]).filter(Boolean) })

// A starting price such as "From $150" becomes an offer with a minimum price.
const offer = t => { const n = parseFloat(String(t || '').replace(/[^\d.]/g, '')), cur = { '$': 'USD', '£': 'GBP', '€': 'EUR' }[(String(t).match(/[$£€]/) || [])[0]]; return n && cur ? { offers: { '@type': 'Offer', priceSpecification: { '@type': 'PriceSpecification', minPrice: n, priceCurrency: cur } } } : {} }

// Everything a search engine needs for one address, or null when the page does not exist.
export function metaFor(path, c) {
  const p = path.replace(/\/+$/, ''), url = SITE + p + '/'
  const make = (title, text, graph, more) => ({ title, text, path: p + '/', ld: graph && { '@context': 'https://schema.org', '@graph': graph }, ...more })
  const s = c.services.find(x => x.path === p), k = KEY[p]
  if (s) return make(s.seoT || `${s.title} | Hashtarg`, s.seoD || s.text, [
    { '@type': 'Service', '@id': url + '#service', name: s.heading || s.title, serviceType: s.title, description: s.text, url, areaServed: 'Worldwide', provider: { '@id': ORG }, ...offer(s.price), hasOfferCatalog: { '@type': 'OfferCatalog', name: s.title, itemListElement: s.fit.map(f => ({ '@type': 'Offer', itemOffered: { '@type': 'Service', name: f } })) } },
    org(c), crumbs([['Services', '/services/'], [s.title, s.path + '/']]), ...faqLd(pairs(s.faq))])
  const sp = !s && subsOf(c).find(x => x.path === p)
  if (sp) return make(sp.seoT || `${sp.title} | Hashtarg`, sp.seoD || sp.text, [
    { '@type': 'Service', '@id': url + '#service', name: sp.heading || sp.title, serviceType: sp.title, description: sp.text, url, areaServed: 'Worldwide', provider: { '@id': ORG }, isRelatedTo: { '@type': 'Service', name: sp.parent.title, url: SITE + sp.parent.path + '/' }, ...offer(sp.price), hasOfferCatalog: { '@type': 'OfferCatalog', name: sp.title, itemListElement: sp.fit.map(f => ({ '@type': 'Offer', itemOffered: { '@type': 'Service', name: f } })) } },
    org(c), crumbs([['Services', '/services/'], [sp.parent.title, sp.parent.path + '/'], [sp.title, sp.path + '/']]), ...faqLd(pairs(sp.faq))])
  if (k) {
    const type = { about: 'AboutPage', contact: 'ContactPage', portfolio: 'CollectionPage', services: 'CollectionPage', blog: 'Blog' }[k] || 'WebPage'
    const page = { '@type': type, '@id': url + '#page', url, name: c.seo[k], description: c.seo[k + 'Text'], isPartOf: { '@id': SITE + '/#website' }, inLanguage: 'en' }
    if (k === 'blog') page.blogPost = c.posts.map(x => ({ '@type': 'BlogPosting', headline: x.t, url: `${SITE}/blog/${slugOf(x)}/`, datePublished: x.d }))
    const site = { '@type': 'WebSite', '@id': SITE + '/#website', url: SITE + '/', name: 'Hashtarg', inLanguage: 'en', publisher: { '@id': ORG } }
    return make(c.seo[k], c.seo[k + 'Text'], [page, org(c), ...(k === 'home' ? [site, ...faqLd(pairs(c.seo.faq))] : [crumbs([[c.pages[k] || c.about.title, p + '/']])])])
  }
  if (p === '/privacy-policy') return make(c.seo.privacy, c.seo.privacyText, [crumbs([[c.legal.privacyTitle, p + '/']])])
  if (p === '/terms-and-conditions') return make(c.seo.terms, c.seo.termsText, [crumbs([[c.legal.termsTitle, p + '/']])])
  const a = p.startsWith('/blog/') && c.posts.find(x => slugOf(x) === p.slice(6))
  return a ? make(`${a.t} | Hashtarg`, a.s, null, { ld: schema(a), type: 'article', img: a.img, date: a.d }) : null
}
