import { useEffect, useRef, useState } from 'react'
import Icon from '../components/Icon'
import { ask, toast } from './Confirm'
import { useContent, useStatus, load, current, saveSection, resetSection, isEdited, exportAll, importAll, src } from '../content/content'
import { api } from '../api'
import RichText, { tip } from './RichText'

/* What can be edited. Field: [key, label, type, help]. Types: text (default), area, long, num, lines, image, portrait, icon, cat, stars, date.
   A field without a key is a small heading inside the form. One section may show only some of its fields; the others are kept as they are. */
const head = (k, l) => [[k, `${l}: heading`], [k + 'Hot', `${l}: highlighted words`, , 'Must match words in the heading exactly.'], [k + 'Text', `${l}: introduction`, 'area']]
const HOT = ['hot', 'Highlighted words', , 'Shown in amber. Must match words in the heading exactly.']
const FAQ = 'One per line, in the form: Question? | Answer', NAME = 'Write {service} where the service name should appear.', T = 'About 60 characters. Include the words clients search for.', D = 'About 155 characters.'
const found = (k, l) => [[k, `${l}: search title`, , T], [k + 'Text', `${l}: search description`, 'area', D]]

const CTA = ['cta', 'Closing invitation and enquiry form', '/#enquiry', [['title', 'Heading'], HOT, ['text', 'Text', 'area'], ['points', 'Assurances', 'lines', 'One per line. Shown with a check mark.'], [, 'Enquiry form'], ['form', 'Form heading'], ['formText', 'Form introduction'], ['formBtn', 'Form button'], ['serviceLabel', 'Service choice label', , 'Read aloud by screen readers.'], ['nameLabel', 'Name field'], ['detailsLabel', 'Request field'], ['detailsHint', 'Example inside the request field'], ['thanks', 'Message after sending'], ['thanksText', 'Text below that message', 'area']]]
const STATS = ['stats', 'Company figures', '/about', { item: 'figure', fixed: true, name: s => `${s.n}${s.s}`, sub: s => s.l, fields: [['n', 'Number', 'num'], ['s', 'Symbol after the number'], ['l', 'Label'], ['icon', 'Icon', 'icon']] }]
const STEPS = ['steps', 'Working process', '/', { item: 'step', fixed: true, note: 'These three steps are shown on the home, Services and About pages, and on every service page.', name: s => s.t, fields: [['t', 'Step name'], ['d', 'Description', 'area'], ['icon', 'Icon', 'icon']] }]
const REVIEWS = ['reviews', 'Client reviews', '/', { item: 'review', name: s => s.a, sub: s => s.l, blank: { q: '', r: 5, a: '', l: '', img: '' }, note: 'With six or more reviews, the moving rows show each full review. Publish only genuine client feedback.', fields: [['a', 'Client name'], ['l', 'Country'], ['r', 'Stars', 'stars'], ['q', 'Review', 'area'], ['img', 'Client photo', 'image', 'Optional. A neutral placeholder portrait is shown while this is empty.'], ['svc', 'Service', 'cat', 'Optional. The review is shown first on the page of this service.']] }]
const RATING = [['reviews', 'Reviews heading'], ['score', 'Average rating'], ['scoreText', 'Text below the rating', 'area'], ['reviewMore', 'Reviews: see more button (phones)']]
const FOUNDER = [['heading', 'Story heading', , 'A year in this heading is also shown behind the portrait.'], ['body', 'Story', 'long', 'Leave an empty line between paragraphs. The home page shows the first two.'], ['owner', 'Founder portrait', 'portrait'], ['ownerName', 'Founder name', , 'Shown with the portrait on the home and About pages.'], ['ownerRole', 'Founder role'], ['more', 'Button on the home page']]

const VIEWS = {
  home: [
    ['hero', 'Opening section', '/', [['h1', 'Main heading (H1)', , 'The page heading for search engines, shown small above the large line.'], ['title', 'Large line'], HOT, ['before', 'Text before the changing service name'], ['after', 'Text after it'], ['second', 'Second button'], ['rating', 'Rating'], ['t1', 'Rating text'], ['t2', 'Second fact'], ['t3', 'Third fact']]],
    ['home', 'Section texts', '/', [[, 'Services'], ['services', 'Services heading'], ['servicesText', 'Services introduction', 'area'], [, 'From raw data to a business case'], ['compare', 'Heading'], ['compareText', 'Text', 'area'], ['flow', 'Stages', 'lines', 'Exactly three lines, in the form: Title: description'], [, 'Video'], ['videoTag', 'Label'], ['video', 'Heading'], ['videoText', 'Text', 'area'], ['videoPoints', 'Points', 'lines', 'One per line.'], ['videoBtn', 'Button'], ['videoLink', 'Button address', , 'For example /data-analysis-power-bi.'], ['videoSrc', 'Video file address', , 'An MP4 file, for example /media/home.mp4. Leave empty to hide the section.'], ['videoPoster', 'Image shown before the video plays', , 'A 16:9 image address, for example /media/home-poster.webp.'], ['videoPlay', 'Play button description', , 'Read aloud by screen readers.'], ['videoPause', 'Pause button description', , 'Read aloud by screen readers.'], ['videoFull', 'Full screen button description', , 'Read aloud by screen readers.'], [, 'Who we help'], ['help', 'Heading'], ['helpText', 'Text', 'area'], ['helpList', 'Needs', 'lines', 'One per line.'], [, 'Separate services, such as web portals'], ['portalTag', 'Label'], ['portalLine', 'Main line'], ['portalBtn', 'Button'], ['portalAi', 'Optional extra: heading'], ['portalAiText', 'Optional extra: text', 'area', 'Shown beside the picture and on the page of the service. Leave the heading empty to hide it.'], [, 'Projects and process'], ['work', 'Projects heading'], ['workBtn', 'Projects button'], ['story', 'Process heading'], [, 'Reviews'], ...RATING, [, 'Frequently asked questions'], ['faq', 'Questions heading', , 'Also used on the service pages.'], ['faqText', 'Text below it']]],
    ['seo', 'Questions and search result', '/', [['faq', 'Frequently asked questions', 'lines', FAQ], ...found('home', 'Home')]], CTA],
  services: [
    ['services', 'Services', '/services', { item: 'service', name: s => s.title, sub: s => s.cat, pic: 'cover', blank: { cat: '', title: '', path: '', word: '', icon: 'doc', own: false, text: '', points: [], fit: [], cover: '', faq: [], steps: [], seoT: '', seoD: '' }, note: 'Each service has its own page. Use the arrows to change the order.', gone: 'Its page will be removed from the website when you save your changes.',
      fields: [['title', 'Service name'], ['heading', 'Main heading (H1)', , 'The large heading on the service page, written for search engines. While empty, the service name is used.'], ['cat', 'Short label', , 'Shown in filters and buttons, for example Excel. Projects follow when you rename it.'], ['word', 'Name in the opening section', , 'Completes the sentence “We design and deliver …”.'], ['path', 'Web address', , 'Leave empty to use the service name. Changing it breaks links that clients and search engines already have.'], ['icon', 'Icon', 'icon'], ['text', 'Opening text', 'area', 'Who the service is for and what they get. Shown below the main heading and on service cards.'], ['about', 'About this service', 'long', 'Shown beside the image after the opening section. Leave an empty line between paragraphs.'], ['points', 'What is included', 'lines', 'One item per line.'], ['fit', 'Typical applications', 'lines', 'One item per line. The first two are shown in the menu.'], ['deliver', 'Deliverables', 'lines', 'What the client receives. One item per line.'], ['time', 'Delivery time', , 'For example: Most projects are delivered within 48 to 72 hours.'], ['price', 'Starting price', , 'For example: From $150. While empty, no price is shown.'], ['cover', 'Image', 'image'], ['faq', 'Frequently asked questions', 'lines', FAQ], ['own', 'Separate service', 'check', 'Shown in its own section on the home and Services pages, like the web portals. Its page links only to separate services.'], ['steps', 'Own working process', 'lines', 'Optional. One step per line, in the form: Title: description. While empty, the general process is shown.'], ['seoT', 'Search title', , T], ['seoD', 'Search description', 'area', D]] }],
    ['subs', 'Specialist pages', '/services', { item: 'specialist page', name: s => s.title, sub: s => `${s.svc} › /${s.slug}`, pic: 'cover', blank: { svc: 'PowerPoint', slug: '', title: '', heading: '', text: '', about: '', points: [], fit: [], deliver: [], time: '', price: '', cover: '', match: '', reads: [], faq: [], seoT: '', seoD: '' }, note: 'Focused landing pages under a main service, for example Pitch deck design under PowerPoint. Each has its own address, shown in the menu, the footer and on its main service page.', gone: 'Its page will be removed from the website when you save your changes.',
      fields: [['svc', 'Main service', 'cat', 'The page sits under this service, for example /powerpoint-presentation/pitch-deck-design.'], ['title', 'Page name'], ['slug', 'Web address', , 'Lowercase words with hyphens, added after the main service address. Leave empty to use the page name. Do not change it after publication.'], ['heading', 'Main heading (H1)', , 'The large heading, written for search engines.'], ['text', 'Opening text', 'area', 'Shown below the heading and on cards.'], ['about', 'Page content', 'long', 'The opening paragraphs appear beside the image. Each ## heading starts a section of the guide below, listed in its contents.'], ['points', 'What is included', 'lines', 'One item per line.'], ['fit', 'Typical uses', 'lines', 'One item per line.'], ['deliver', 'Deliverables', 'lines', 'One item per line.'], ['time', 'Delivery time'], ['price', 'Starting price', , 'For example: From $250. While empty, no price is shown.'], ['cover', 'Image', 'image'], ['match', 'Project keywords', , 'Words separated by commas. Portfolio projects whose name or description contains them are shown first. Write before to show before and after redesigns.'], ['reads', 'Related articles', 'lines', 'Article web addresses, one per line, for example how-many-slides-pitch-deck. These articles link back to this page.'], ['faq', 'Frequently asked questions', 'lines', FAQ], ['seoT', 'Search title', , T], ['seoD', 'Search description', 'area', D]] }],
    ['pages', 'Services page', '/services', [['services', 'Heading'], ['servicesHot', 'Highlighted words', , 'Must match words in the heading exactly.'], ['servicesText', 'Introduction', 'area'], ['process', 'Process heading']]],
    ['servicePage', 'Texts on every service page', '/services', [['aboutTag', 'About label'], ['about', 'About heading', , NAME], ['aboutBtn', 'About button'], ['included', 'Included heading'], ['apps', 'Applications heading'], ['appsText', 'Applications text', 'area'], ['work', 'Projects heading', , NAME], ['workBtn', 'Projects button'], ['related', 'Articles heading'], ['relatedBtn', 'Articles button'], ['next', 'Label above the next service'], ['explore', 'Link to a service', , NAME], [, 'Deliverables, price and reviews'], ['deliverTag', 'Deliverables label'], ['deliver', 'Deliverables heading', , NAME], ['time', 'Delivery time label'], ['price', 'Starting price label'], ['priceNote', 'Note below the price', 'area'], ['quoteText', 'Text beside the quote button', 'area'], ['reviews', 'Reviews heading'], ['others', 'Related services heading'], ['caseStudies', 'Projects text', 'area'], [, 'Specialist pages'], ['specialTag', 'Label in menu, footer and sections'], ['special', 'Heading on the main service page', , NAME], ['specialText', 'Text on the main service page', 'area'], ['more', 'Card link'], ['main', 'Link to the main service'], ['guideTag', 'Label above the guide'], ['contents', 'Contents heading']]],
    STEPS, ['seo', 'Search result', '/services', found('services', 'Services')], CTA],
  portfolio: [
    ['work', 'Projects', '/portfolio', { item: 'project', name: s => s.t, sub: s => s.c, pic: 'img', blank: { img: '', t: '', d: '', c: '' }, note: 'Projects with a before image (up to seven) are featured on the home page with a before and after comparison. Use the arrows to change the order.', fields: [['t', 'Client or project name'], ['d', 'Short description'], ['c', 'Category', 'cat', 'Categories are the services.'], ['img', 'Image', 'image', 'Any size. It is cropped to 5:4 and compressed automatically.'], ['before', 'Before image', 'image', 'Optional. The material as the client supplied it. Projects with a before image are featured on the home page with a before and after comparison.']] }],
    ['pages', 'Portfolio page', '/portfolio', [['portfolio', 'Heading'], ['portfolioHot', 'Highlighted words', , 'Must match words in the heading exactly.'], ['portfolioText', 'Introduction', 'area']]],
    ['seo', 'Search result', '/portfolio', found('portfolio', 'Portfolio')], CTA],
  blog: [
    ['posts', 'Articles', '/blog', { item: 'article', name: s => s.t, sub: s => s.d > new Date().toLocaleDateString('en-CA') ? `Scheduled · publishes on ${new Date(s.d + 'T00:00').toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric' })} · ${s.c}` : s.c, pic: 'img', blank: { slug: '', t: '', c: 'Presentations', d: new Date().toISOString().slice(0, 10), art: '', svc: '', img: '', alt: '', s: '', key: [], body: '', faq: [] }, note: 'The first article is the lead story. Use the arrows to change the order.', fields: [['t', 'Title'], ['slug', 'Web address', , 'Lowercase words with hyphens. Do not change it after publication. Leave empty to use the title.'], ['c', 'Topic'], ['d', 'Publication date', 'date', 'Articles with a future date are saved as drafts. They stay hidden from visitors and search engines and publish automatically on that date.'], ['svc', 'Related service', 'cat', 'Shown beside the article and on the page of that service.'], ['s', 'Summary', 'area', 'Shown on the blog page and in search results. Keep it below 160 characters.'], ['key', 'Key points', 'lines', 'One per line.'], ['body', 'Article', 'long', 'Leave an empty line between blocks. ## heading, - list item, 1. numbered item, > highlighted note, **bold**, [link text](/page). Chart: ::bars Title | Label 40 | Label 90*   Comparison: ::pair Avoid: text | Prefer: text   Image: ::image address | caption'], ['faq', 'Frequently asked questions', 'lines', FAQ], ['img', 'Cover image', 'image', 'Optional. Cover artwork is drawn automatically while this is empty.'], ['alt', 'Image description', , 'One sentence for search engines and screen readers.']] }],
    ['blogPage', 'Texts on the blog and article pages', '/blog', [[, 'Blog page'], ['search', 'Search field'], ['all', 'Filter for all topics'], ['topics', 'Topic filter label', , 'Read aloud by screen readers.'], ['read', 'Link on the lead article'], ['minutes', 'Reading time', , 'Write {n} where the number of minutes should appear.'], ['noHits', 'Message when nothing is found', , 'Write {q} where the search words should appear.'], ['showAll', 'Button to clear the search'], [, 'Article page'], ['home', 'Breadcrumb: home'], ['blog', 'Breadcrumb: blog'], ['toc', 'Contents heading'], ['key', 'Key points heading'], ['faq', 'Questions heading'], ['byline', 'Author line'], ['copy', 'Copy link button'], ['copied', 'Message after copying'], ['service', 'Link to the related service'], ['more', 'Further articles heading'], ['allBtn', 'Button to the blog'], ['inlineTitle', 'Invitation inside the article: heading'], ['inlineText', 'Invitation inside the article: text', 'area', 'Write {service} where the name of the related service should appear.'], [, 'Article not found'], ['missing', 'Heading'], ['missingText', 'Text'], ['missingBtn', 'Button']]]],
  reviews: [REVIEWS, ['home', 'Rating summary', '/', RATING]],
  about: [['about', 'About page', '/about', [['title', 'Heading'], HOT, ['text', 'Introduction', 'area'], ...FOUNDER]], STATS, STEPS],
  pages: [['pages', 'Page headings and introductions', '/services', [...head('services', 'Services'), ...head('portfolio', 'Portfolio'), ...head('blog', 'Blog'), ...head('quote', 'Quotation'), ...head('contact', 'Contact'), ...head('book', 'Booking'), ['process', 'Process heading']]],
    ['forms', 'Shared form texts', '/contact', [['name', 'Name field'], ['email', 'Email field'], ['company', 'Company field'], ['back', 'Back button'], ['next', 'Continue button'], ['viewWork', 'Portfolio button after sending'], ['agree', 'Consent line below the forms', 'area', 'Links are written as [link text](/address).'], ['failed', 'Message when an enquiry cannot be sent', 'area', 'Write {email} where the email address should appear.']]],
    ['contactPage', 'Contact page', '/contact', [['services', 'Services heading'], ['details', 'Message field'], ['detailsHint', 'Example inside the message field'], ['send', 'Send button'], ['sent', 'Message after sending', 'area', 'Write {name} where the sender’s name should appear.'], [, 'Other ways to reach us'], ['other', 'Heading'], ['quoteText', 'Text below the quotation link'], ['bookText', 'Text below the booking link'], ['emailLabel', 'Email label']]],
    ['quotePage', 'Quotation page', '/get-a-quote', [['steps', 'Step names', 'lines', 'Exactly four lines.'], [, 'Step 1: services'], ['q1', 'Question'], ['q1Hint', 'Hint'], ['pickError', 'Message when no service is selected'], [, 'Step 2: scope'], ['q2', 'Question'], ['q2Hint', 'Hint'], ['slidesLabel', 'Slides heading', , 'Shown when a presentation service is selected.'], ['slides', 'Slide options', 'lines', 'One per line.'], ['dashLabel', 'Dashboards heading', , 'Shown when a data service is selected.'], ['dash', 'Dashboard options', 'lines', 'One per line.'], ['readyLabel', 'Content heading'], ['ready', 'Content options', 'lines', 'One per line, in the form: Title: description'], [, 'Step 3: timing and budget'], ['q3', 'Question'], ['q3Hint', 'Hint'], ['whenLabel', 'Deadline heading'], ['when', 'Deadline options', 'lines', 'One per line.'], ['budgetLabel', 'Budget heading'], ['budget', 'Budget options', 'lines', 'One per line.'], [, 'Step 4: your details'], ['q4', 'Question'], ['q4Hint', 'Hint'], ['phone', 'Phone field'], ['purpose', 'Purpose heading'], ['details', 'Details field'], ['detailsHint', 'Example inside the details field'], ['submit', 'Submit button'], ['failed', 'Message when the request cannot be sent', 'area', 'Write {email} where the email address should appear.'], [, 'Summary beside the form'], ['summary', 'Heading'], ['count', 'Progress', , 'Write {n} for the answered questions and {total} for all of them.'], ['sumServices', 'Services label'], ['sumSize', 'Size label'], ['sumContent', 'Content label'], ['sumDeadline', 'Deadline label'], ['sumBudget', 'Budget label'], ['none', 'Text while nothing is selected'], ['talk', 'Line above the booking link'], ['after', 'What happens next', 'lines', 'Three lines, in the form: Title: description'], [, 'After sending'], ['doneTitle', 'Heading'], ['doneHot', 'Highlighted words', , 'Must match words in the heading exactly.'], ['doneText', 'Text', 'area', 'Write {name} and {email} where the client’s details should appear.'], ['ref', 'Reference label']]],
    ['bookPage', 'Booking page', '/book', [['steps', 'Step names', 'lines', 'Exactly three lines.'], [, 'Summary beside the form'], ['summary', 'Heading'], ['duration', 'Duration label'], ['durationText', 'Duration', , 'Write {n} where the number of minutes should appear.'], ['service', 'Service label'], ['date', 'Date and time label'], ['zone', 'Time zone label'], ['none', 'Text while nothing is selected'], [, 'Step 1: services'], ['q1', 'Question'], ['q1Hint', 'Hint'], [, 'Step 2: date and time'], ['q2', 'Question'], ['q2Hint', 'Hint', , 'Write {zone} where the visitor’s time zone should appear.'], ['pickDay', 'Text before a date is selected'], ['morning', 'Morning'], ['afternoon', 'Afternoon'], ['evening', 'Evening'], ['noTimes', 'Message when a date has no times left'], ['available', 'Times available on a date', , 'Read aloud by screen readers. Write {n} for the number of times.'], ['unavailable', 'Date not available', , 'Read aloud by screen readers.'], ['calError', 'Message when the calendar cannot be loaded'], ['retry', 'Retry button'], ['taken', 'Message when a time was just booked'], [, 'Step 3: your details'], ['q3', 'Heading'], ['q3Hint', 'Hint'], ['phone', 'Phone field'], ['whatsapp', 'Phone field for WhatsApp calls'], ['method', 'Meeting method heading'], ['details', 'Details field'], ['detailsHint', 'Example inside the details field'], ['submit', 'Confirm button'], ['failed', 'Message when the booking cannot be saved', 'area', 'Write {email} where the email address should appear.'], [, 'After booking'], ['doneTitle', 'Heading'], ['doneHot', 'Highlighted words', , 'Must match words in the heading exactly.'], ['thanks', 'Thank-you line', , 'Write {name} where the client’s first name should appear.'], ['thanksText', 'Text', 'area', 'Write {date}, {time} and {email} where those details should appear.'], ['ref', 'Reference label'], ['calendar', 'Calendar button']]]],
  seo: [['seo', 'Search titles and descriptions', '/', [...[['home', 'Home'], ['services', 'Services'], ['portfolio', 'Portfolio'], ['about', 'About'], ['contact', 'Contact'], ['quote', 'Quotation'], ['book', 'Booking'], ['blog', 'Blog'], ['privacy', 'Privacy policy'], ['terms', 'Terms and conditions']].flatMap(([k, l]) => [[, l], [k, 'Search title', , T], [k + 'Text', 'Search description', 'area', D]]), [, 'Other'], ['notFound', 'Title of the page-not-found page'], ['faq', 'Home page questions', 'lines', FAQ]]]],
  legal: [['legal', 'Privacy policy and terms', '/privacy-policy', [['updated', 'Last updated', 'date'], ['updatedLabel', 'Date line below the heading', , 'Write {date} where the date should appear.'], ['toc', 'Contents label', , 'Read aloud by screen readers.'], [, 'Privacy policy'], ['privacyTitle', 'Heading'], ['privacyHot', 'Highlighted words', , 'Must match words in the heading exactly.'], ['privacy', 'Privacy policy', 'long', 'Use ## for headings and - for lists.'], [, 'Terms and conditions'], ['termsTitle', 'Heading'], ['termsHot', 'Highlighted words', , 'Must match words in the heading exactly.'], ['terms', 'Terms and conditions', 'long', 'Use ## for headings and - for lists.']]]],
  settings: [['site', 'Contact details and labels', '/contact', [['email', 'Email address'], ['whatsapp', 'WhatsApp number', , 'With country code, for example +880 1XXX XXXXXX. While empty, the button opens the contact page.'], ['waLabel', 'WhatsApp label'], ['waText', 'WhatsApp opening message', 'area'], ['book', 'Booking button'], ['quote', 'Quotation button'], [, 'Footer'], ['footTitle', 'Invitation above the footer'], ['footText', 'Invitation text'], ['footer', 'Footer text', 'area'], ['linkedin', 'LinkedIn address'], ['instagram', 'Instagram address'], ['facebook', 'Facebook address'], ['x', 'X address'], [, 'Consultation reminder, shown once per visit'], ['askTitle', 'Heading'], ['askText', 'Text', 'area'], ['askBtn', 'Button'],
    [, 'Menu and footer'], ['navServices', 'Menu: Services'], ['navPortfolio', 'Menu: Portfolio'], ['navAbout', 'Menu: About'], ['navBlog', 'Menu: Blog'], ['navContact', 'Menu: Contact'], ['footServices', 'Footer: services heading'], ['footCompany', 'Footer: company heading'], ['footContact', 'Footer: contact heading'], ['footWhere', 'Footer: countries heading'], ['privacyLink', 'Link to the privacy policy'], ['termsLink', 'Link to the terms and conditions'], ['creditText', 'Footer: developer credit text'], ['creditName', 'Footer: developer name'], ['creditUrl', 'Footer: developer website'], ['copyright', 'Company name', , 'Shown after the © sign and used as the logo description.'], ['freeBtn', 'Consultation button on phones'], ['waAria', 'WhatsApp button description', , 'Read aloud by screen readers.'],
    [, 'Analytics consent'], ['consent', 'Question', 'area'], ['decline', 'Decline button'], ['accept', 'Accept button']]],
    ['labels', 'Small labels and messages', '/portfolio', [['all', 'Portfolio filter for all projects'], ['before', 'Before label', , 'Shown on before and after comparisons.'], ['after', 'After label'], ['dragHint', 'Hint below the home page comparison'], ['fullView', 'Button to open a project in full size'], ['filter', 'Project filter label', , 'Read aloud by screen readers, like the labels below.'], ['compare', 'Comparison slider'], ['prev', 'Previous project button'], ['next', 'Next project button'], ['close', 'Close button'], ['menu', 'Menu button on phones'], ['crumb', 'Breadcrumb navigation'], [, 'Page not found'], ['lost', 'Heading'], ['lostText', 'Text'], ['lostHome', 'Home page button'], ['lostServices', 'Services button']]]],
}

const dirty = new Set()
export const guard = async () => { if (!dirty.size || await ask({ icon: 'doc', title: 'Leave without saving?', text: 'Your unsaved changes on this page will be lost.', yes: 'Leave page', no: 'Keep editing' })) { dirty.clear(); return true } return false }
const useDirty = (id, on) => useEffect(() => { on ? dirty.add(id) : dirty.delete(id); const f = e => dirty.size && e.preventDefault(); addEventListener('beforeunload', f); return () => { dirty.delete(id); removeEventListener('beforeunload', f) } }, [id, on])

export default function Content({ tab }) {
  const ok = useStatus() === 'ok', views = VIEWS[tab], [err, setErr] = useState('')
  // Editing starts from what is in the database now, never from an older copy in this browser.
  const get = () => { setErr(''); load().catch(e => setErr(e.message)) }
  useEffect(() => { get() }, []) // eslint-disable-line
  if (!ok) return <section className="panel wait" role="status">{err ? <><b>The content could not be loaded</b><p>{err}</p><button className="btn amber" onClick={get}>Try again</button></> : <><p className="sr-only">Loading content</p><Skel /></>}</section>
  return <div className="cms">
    {views.length > 2 && <Jump views={views} />}
    {tab === 'home' && <p className="also"><Icon n="list" s={18} />The services on the home page are managed under Services, and the featured projects under Portfolio.</p>}
    {views.map(([k, t, url, spec]) => <Section key={tab + k} k={k} title={t} url={url} spec={spec} />)}{tab === 'settings' && <><Password /><Backup /></>}</div>
}

const Skel = () => <div className="skel" aria-hidden="true">{[0, 1, 2].map(i => <div key={i}><i style={{ width: '32%' }} /><i /><i style={{ width: '72%' }} /></div>)}</div>

// Section tabs. The tab of the section in view is highlighted while scrolling.
function Jump({ views }) {
  const [at, setAt] = useState(views[0][0]), bar = useRef(null)
  useEffect(() => {
    const f = () => { let n = views[0][0]; for (const [k] of views) { const e = document.getElementById('sect-' + k); if (e && e.getBoundingClientRect().top < 180) n = k } setAt(n) }
    f(); addEventListener('scroll', f, { passive: true }); return () => removeEventListener('scroll', f)
  }, [views])
  useEffect(() => { const b = bar.current, e = b?.querySelector('[aria-current]'); if (e && b.scrollWidth > b.clientWidth) b.scrollTo({ left: e.offsetLeft - 16, behavior: 'smooth' }) }, [at])
  return <nav className="jump" aria-label="Sections" ref={bar}>{views.map(([k, t], i) => <button key={k} type="button" aria-current={at === k ? 'true' : undefined} onClick={() => { const e = document.getElementById('sect-' + k); scrollTo({ top: e.getBoundingClientRect().top + scrollY - 150, behavior: 'smooth' }) }}><i>{i + 1}</i>{t}</button>)}</nav>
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
  const [v, set] = useState(() => structuredClone(live)), [msg, setMsg] = useState(''), [bad, setBad] = useState(false), [busy, setBusy] = useState(false), [base, setBase] = useState(live), [fe, setFe] = useState(null)
  if (base !== live) { setBase(live); set(structuredClone(live)) } // saved or restored elsewhere
  const on = JSON.stringify(v) !== JSON.stringify(live)
  useDirty(title, on)
  const edit = x => { set(x); setBad(false); setFe(null) }
  const run = async (act, done) => {
    setBusy(true); setMsg(''); setBad(false); setFe(null)
    let ok = false
    try { await act(); set(structuredClone(current(k))); setMsg(done); toast(`${title}: ${done}`); ok = true }
    catch (e) {
      setBad(true); setMsg(`Not saved. ${explain(e, spec)}`); const [, n, f] = e.field?.split('.') || []
      // The message is also shown below the field it is about.
      if (n) setFe(arr ? /^\d+$/.test(n) && { i: +n, k: f, m: e.message.replace(/^The data\.\S+( field)?/, 'This field') } : { k: n, m: e.message.replace(/^The data\.\S+( field)?/, 'This field') })
    }
    setBusy(false); return ok
  }
  const save = () => run(() => saveSection(k, v), 'Saved. The website is updated.')
  const restore = async () => { if (await ask({ icon: 'clock', title: 'Restore the original content?', text: `Every edit made to “${title}” will be removed. This cannot be undone.`, yes: 'Restore' })) run(() => resetSection(k, keys), 'Original content restored.') }
  return (
    <section className="panel sect" id={'sect-' + k}>
      <header><div><h2>{title}</h2><p>{arr ? count(v, spec) : `${spec.filter(f => f[0]).length} fields`}{isEdited(k, keys) ? ', edited' : ''}</p></div><a href={url} target="_blank" rel="noreferrer"><Icon n="globe" s={16} />View page</a>{isEdited(k, keys) && <button disabled={busy} onClick={restore}>Restore original</button>}</header>
      <fieldset className="lock" disabled={busy}>{arr ? <Items v={v} set={edit} spec={spec} cats={all.services.map(s => s.cat)} fe={fe} busy={busy} msg={msg} bad={bad} save={n => run(() => saveSection(k, n), 'Saved. The website is updated.')} /> : <Groups spec={spec} v={v} live={live} fe={fe} edit={edit} />}</fieldset>
      <footer className={on || bad ? 'live' : ''}><span role={bad ? 'alert' : 'status'} className={bad ? 'bad' : on && !busy ? 'dirty' : msg && !busy ? 'done' : ''}>{busy ? 'Saving' : bad ? msg : on ? 'Unsaved changes' : msg}</span>{on && <button className="btn line" disabled={busy} onClick={async () => { if (await ask({ title: 'Discard your changes?', text: `Unsaved changes to “${title}” will be lost.`, yes: 'Discard', no: 'Keep editing' })) { set(structuredClone(live)); setBad(false); setMsg('') } }}>Discard</button>}<button className="btn amber" disabled={!on || busy} onClick={save}>Save changes</button></footer>
    </section>
  )
}

// For services, the separate ones (like the web portals) are counted apart, as the website shows them in their own section.
const plural = (n, w) => `${n} ${w}${n === 1 ? '' : 's'}`
const count = (v, spec) => { const o = spec.item === 'service' ? v.filter(x => x.own).length : 0; return o ? `${plural(v.length - o, 'main service')}, ${plural(o, 'separate service')}` : plural(v.length, spec.item) }

// Grouped texts are shown as tabs, one group at a time. A tab shows how many fields it has and marks unsaved edits and errors.
function Groups({ spec, v, live, fe, edit }) {
  const list = groups(spec), [t, setT] = useState(0), bad = list.findIndex(g => g.f.some(f => f[0] === fe?.k))
  useEffect(() => { if (bad >= 0) setT(bad) }, [bad])
  const g = list[Math.min(t, list.length - 1)], changed = x => x.f.some(f => JSON.stringify(v[f[0]]) !== JSON.stringify(live[f[0]]))
  const pair = x => { const t = x.f.find(f => f[3] === T), d = t && x.f.find(f => f[0] === t[0] + 'Text'); return d && { t: v[t[0]] || '', d: v[d[0]] || '' } }
  const fields = x => <>{pair(x) && <Serp {...pair(x)} name={x.h} />}<div className="flds">{x.f.map(f => <Field key={f[0]} f={f} v={v[f[0]]} err={fe?.k === f[0] && fe.m} on={y => edit(o => ({ ...o, [f[0]]: y }))} />)}</div></>
  if (list.length < 2) return <div className="grps"><div className="grp">{fields(g)}</div></div>
  return (
    <div className="gtabs">
      <div className="gtab-bar" role="tablist">{list.map((x, i) => (
        <button key={i} type="button" role="tab" aria-selected={i === t} className={i === t ? 'on' : ''} onClick={() => setT(i)}>
          <span>{x.h || 'General'}</span><em>{x.f.length}</em>{changed(x) && <i className="gdot" title="Unsaved changes" />}{i === bad && <i className="gdot bad" title="Needs attention" />}
        </button>))}</div>
      <div className="gtab-body" role="tabpanel"><div className="gtab-head"><b>{g.h || 'General'}</b><small>{g.f.length} fields</small></div>{fields(g)}</div>
    </div>
  )
}

// How a page appears in Google, with a length check for the title and the description.
function Serp({ t, d, name }) {
  const bar = (n, lo, hi) => { const ok = n >= lo && n <= hi, w = Math.min(100, n / hi * 100); return <span className={`smeter ${ok ? 'ok' : n > hi ? 'over' : 'short'}`}><i style={{ width: w + '%' }} /><small>{n} / {hi} · {ok ? 'Good length' : n > hi ? 'Too long, Google may cut it off' : 'Could be longer'}</small></span> }
  return (
    <div className="serp">
      <div className="serp-info"><Icon n="search" s={18} /><p><b>How {name || 'this page'} appears in Google.</b> The title is the blue link people click; the description below it convinces them to visit. Use the words clients search for, such as the service name, and keep each within the recommended length.</p></div>
      <div className="serp-card"><small>hashtarg.com › {(name || '').toLowerCase()}</small><b>{t || 'Search title'}</b><p>{d || 'Search description'}</p></div>
      <div className="serp-meters"><label>Title {bar(t.length, 30, 60)}</label><label>Description {bar(d.length, 120, 160)}</label></div>
    </div>
  )
}

// Fields between two headings form one group.
const groups = spec => spec.reduce((a, f) => { if (!f[0]) a.push({ h: f[1], f: [] }); else { if (!a.length) a.push({ f: [] }); a.at(-1).f.push(f) } return a }, []).filter(g => g.f.length)

function Items({ v, set, spec, cats, fe, save, busy, msg, bad }) {
  const [q, setQ] = useState(''), [m, setM] = useState(null), find = q.trim().toLowerCase(), hit = it => !find || `${spec.name(it) || ''} ${spec.sub?.(it) || ''}`.toLowerCase().includes(find), shown = v.filter(hit).length
  const move = (i, d) => { const n = [...v];[n[i], n[i + d]] = [n[i + d], n[i]]; set(n) }
  const open = (i, d) => setM({ i, d: structuredClone(d), o: JSON.stringify(d) })
  const add = () => { setQ(''); open(null, { ...structuredClone(spec.blank), ...(spec.blank.c === '' && { c: cats[0] }) }) }
  // A new service is added at the end, every other new item at the top.
  const at = m && (m.i ?? (spec.item === 'service' ? v.length : 0))
  const commit = async () => { const n = m.i === null ? (spec.item === 'service' ? [...v, m.d] : [m.d, ...v]) : v.map((o, k) => k === m.i ? m.d : o); if (await save(n)) setM(null) }
  return <div className="items">
    {(spec.note || !spec.fixed) && <div className="inote"><p><Icon n="list" s={18} />{spec.note}</p>{v.length > 6 && <div className="srch"><Icon n="search" s={18} /><input type="search" aria-label={`Search ${spec.item}s`} placeholder={`Search ${spec.item}s`} value={q} onChange={e => setQ(e.target.value)} /></div>}{!spec.fixed && <button className="btn amber" onClick={add}><Icon n="plus" s={18} />Add {spec.item}</button>}</div>}
    {!v.length && <div className="none"><Icon n={spec.pic ? 'image' : 'doc'} s={36} /><p>There are no {spec.item}s yet.{!spec.fixed && ` Use “Add ${spec.item}” to create the first one.`}</p></div>}
    {find && !shown && <div className="none"><Icon n="search" s={36} /><p>No {spec.item}s match “{q}”.</p></div>}
    {v.map((it, i) => hit(it) && <div key={i} className="item">
      <div className="bar"><button className="ttl" aria-haspopup="dialog" onClick={() => open(i, it)}>
        {spec.pic && (it[spec.pic] ? <img src={src(it[spec.pic])} alt="" loading="lazy" /> : <span className="noimg"><Icon n="image" s={22} /></span>)}<span><b>{spec.name(it) || `New ${spec.item}`}{spec.item === 'service' && it.own && <i className="kind enq">Separate service</i>}</b>{spec.sub && <small>{spec.sub(it)}</small>}</span>{!m && fe?.i === i && <i className="pill bad">Needs attention</i>}<span className="edt"><Icon n="build" s={16} />Edit</span></button>
        {!spec.fixed && <><button className="sq upb" disabled={!i} onClick={() => move(i, -1)} aria-label="Move up"><Icon n="down" s={18} /></button><button className="sq" disabled={i === v.length - 1} onClick={() => move(i, 1)} aria-label="Move down"><Icon n="down" s={18} /></button>
          <button className="sq" aria-label={`Delete ${spec.name(it) || spec.item}`} onClick={async () => { if (!await ask({ title: `Delete this ${spec.item}?`, text: `“${spec.name(it) || `New ${spec.item}`}” ${spec.gone ? `will be deleted. ${spec.gone}` : 'will be removed from the website when you save your changes.'}` })) return; set(v.filter((_, n) => n !== i)) }}><Icon n="trash" s={18} /></button></>}</div>
    </div>)}
    {m && <ItemModal key={m.i ?? 'new'} spec={spec} cats={cats} m={m} setD={d => setM(x => ({ ...x, d: typeof d === 'function' ? d(x.d) : d }))} fe={fe?.i === at ? fe : null} busy={busy} msg={bad ? msg : ''} commit={commit} close={() => setM(null)} />}
  </div>
}

// The form of one item, in a window. Long forms are split into groups with tabs.
function parts(fields) {
  if (fields.some(f => !f[0])) return groups(fields)
  if (fields.length <= 5) return [{ f: fields }]
  const b = { Basics: [], Content: [], Images: [], 'Search result': [] }
  for (const f of fields) b[/^seo/.test(f[0]) ? 'Search result' : ['image', 'portrait'].includes(f[2]) || f[0] === 'alt' ? 'Images' : ['area', 'long', 'lines'].includes(f[2]) ? 'Content' : 'Basics'].push(f)
  return Object.entries(b).filter(x => x[1].length).map(([h, f]) => ({ h, f }))
}
function ItemModal({ spec, cats, m, setD, fe, busy, msg, commit, close }) {
  const r = useRef(null), body = useRef(null), [cur, setCur] = useState(0), isNew = m.i === null, dirty = JSON.stringify(m.d) !== m.o, gs = parts(spec.fields), name = spec.name(m.d)
  useDirty('item ' + spec.item, dirty)
  useEffect(() => { r.current.showModal(); return () => r.current?.close() }, []) // eslint-disable-line
  const shut = async () => { if (busy) return; if (dirty && !await ask({ icon: 'doc', title: 'Close without saving?', text: `Your changes to this ${spec.item} will be lost.`, yes: 'Close', no: 'Keep editing' })) return; close() }
  const spy = () => { const b = body.current, t = b.getBoundingClientRect().top; let n = 0; b.querySelectorAll('.grp').forEach((g, i) => { if (g.getBoundingClientRect().top - t < 80) n = i }); setCur(n) }
  const go = i => { const b = body.current; b.scrollTo({ top: b.querySelectorAll('.grp')[i].offsetTop - 12, behavior: 'smooth' }) }
  return <dialog ref={r} className="imod" aria-labelledby="imod-t" onCancel={e => { e.preventDefault(); shut() }} onClick={e => e.target === r.current && shut()}>
    <div className="mwrap">
      <header><span className="tile"><Icon n={isNew ? 'plus' : 'build'} s={22} /></span><div><small>{isNew ? `New ${spec.item}` : `Edit ${spec.item}`}</small><h2 id="imod-t">{isNew ? `Add ${spec.item}` : `Edit ${spec.item}: ${name || `New ${spec.item}`}`}</h2></div><button type="button" className="sq" aria-label="Close" onClick={shut}><Icon n="close" s={18} /></button></header>
      {gs.length > 1 && <nav className="mtabs" aria-label="Parts of the form">{gs.map((g, i) => <button key={g.h} type="button" aria-current={cur === i ? 'true' : undefined} onClick={() => go(i)}><i>{i + 1}</i>{g.h}</button>)}</nav>}
      <div className="mbody" ref={body} onScroll={spy}><fieldset className="lock" disabled={busy}>{gs.map((g, i) => <section key={i} className="grp">{g.h && <h3>{g.h}</h3>}<div className="flds">{g.f.map(f => <Field key={f[0]} f={f} v={m.d[f[0]]} cats={cats} err={fe?.k === f[0] && fe.m} on={x => setD(o => ({ ...o, [f[0]]: x }))} />)}</div></section>)}</fieldset></div>
      <footer><span role={msg ? 'alert' : 'status'} className={msg ? 'bad' : dirty && !busy ? 'dirty' : ''}>{busy ? 'Saving' : msg || (dirty ? 'Unsaved changes' : 'No changes yet')}</span><button type="button" className="btn line" disabled={busy} onClick={shut}>Cancel</button><button type="button" className="btn amber" disabled={busy || (!dirty && !isNew)} onClick={commit}>{busy ? 'Saving' : isNew ? `Add ${spec.item}` : `Save ${spec.item}`}</button></footer>
    </div>
  </dialog>
}

const ICONS = ['flow', 'portal', 'ai', 'deck', 'slides', 'sheet', 'bi', 'doc', 'image', 'dash', 'brief', 'build', 'deliver', 'delivered', 'satisfied', 'experience', 'rating', 'star', 'user', 'globe', 'clock', 'call', 'mail', 'search', 'check']
function Field({ f: [, label, type = 'text', help], v, on, cats, err }) {
  const p = { value: v ?? '', onChange: e => on(e.target.value), 'aria-invalid': err ? true : undefined }, n = /characters/.test(help || '') && typeof v === 'string' ? v.length : null
  const hint = (help || err || n !== null) && <>{err && <em className="ferr" role="alert">{err}</em>}{help && <small>{help}{n !== null && <span className={`cnt ${n > (+(help.match(/\d+/) || [0])[0] || 1e9) ? 'over' : ''}`}>{n} characters</span>}</small>}</>
  if (type === 'image' || type === 'portrait') return <Upload label={label} v={v} on={on} help={help} tall={type === 'portrait'} />
  if (type === 'check') return <label className="wide keep"><input type="checkbox" checked={!!v} onChange={e => on(e.target.checked)} />{label}{hint}</label>
  if (type === 'icon') return <div className="wide icons" role="group" aria-label={label}><b>{label}</b><div>{ICONS.map(n => <button key={n} type="button" aria-label={n} aria-pressed={v === n} onClick={() => on(n)}><Icon n={n} s={26} /></button>)}</div></div>
  if (type === 'cat') return <label>{label}<select {...p}>{/^Optional/.test(help || '') ? <option value="">None</option> : !cats.includes(v) && <option value={v}>{v || 'Select'}</option>}{cats.map(c => <option key={c}>{c}</option>)}</select>{hint}</label>
  if (type === 'stars') return <label>{label}<select value={v ?? 5} onChange={e => on(+e.target.value)}>{[5, 4, 3, 2, 1].map(n => <option key={n} value={n}>{n} {n === 1 ? 'star' : 'stars'}</option>)}</select></label>
  if (type === 'lines') return <label className="wide">{label}<textarea rows={Math.max(3, (v || []).length + 1)} aria-invalid={err ? true : undefined} value={(v || []).join('\n')} onChange={e => on(e.target.value.split('\n'))} onBlur={() => on((v || []).map(x => x.trim()).filter(Boolean))} />{hint}</label>
  if (type === 'long') return <div className="wide rtf"><b>{label}</b><RichText value={v ?? ''} onChange={on} upload={f => upload(f)} invalid={!!err} />{err && <em className="ferr" role="alert">{err}</em>}{tip(help) && <small>{tip(help)}</small>}</div>
  if (type === 'area') return <label className="wide">{label}<textarea rows={3} {...p} />{hint}</label>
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
    <span className={`pv ${tall ? 'tall' : ''} ${busy ? 'busy' : ''}`}>{v ? <img src={src(v)} alt="Current image" className={tall ? 'tall' : ''} /> : <span className="noimg"><Icon n="image" s={34} w={1.5} /><small>No image</small></span>}</span>
    <div><span className="ubtns"><button type="button" className="btn line" disabled={busy} onClick={() => r.current.click()}><Icon n="image" s={18} />{busy ? 'Uploading' : v ? 'Replace image' : 'Choose image'}</button>{v && !busy && <button type="button" className="btn del" onClick={async () => await ask({ title: 'Remove this image?', text: `The image will be removed from “${label}” when you save your changes.`, yes: 'Remove' }) && on('')}>Remove</button>}</span><small>{help || (tall ? 'A square photo with a transparent background works best.' : 'Drag an image here, or choose a file.')}</small>{err && <p className="err" role="alert">{err}</p>}</div>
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
