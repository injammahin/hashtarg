import posts from './posts.js'
import legal from './legal.js'
import { seo, serviceSeo } from './seo.js'

// Original website content. The admin panel saves edits on top of this; "Restore original" returns to it.
const services = [ // titles, descriptions and questions for search engines are added from seo.js
  { path: '/powerpoint-presentation', icon: 'deck', cat: 'PowerPoint', title: 'PowerPoint Presentation', word: 'PowerPoint presentations',
    text: 'Professionally designed PowerPoint presentations that communicate your message with clarity, structure and confidence.',
    points: ['Custom slide design aligned with your brand guidelines', 'A structured narrative from introduction to conclusion', 'Files prepared for both presentation and print'],
    fit: ['Investor and pitch presentations', 'Company profiles', 'Sales presentations', 'Conference presentations'], cover: 'marquis' },
  { path: '/google-slides-presentation', icon: 'slides', cat: 'Google Slides', title: 'Google Slides Presentation', word: 'Google Slides presentations',
    text: 'Refined Google Slides presentations that your entire team can access, edit and present from any device.',
    points: ['Fully editable and shareable through Google Drive', 'Layouts optimised for screen and projector', 'Efficient turnaround with no compromise on quality'],
    fit: ['Corporate templates', 'Training materials', 'Client proposals', 'Workshop presentations'], cover: 'sparkpr' },
  { path: '/data-analysis-excel', icon: 'sheet', cat: 'Excel', title: 'Data Analysis with Excel', word: 'Excel dashboards',
    text: 'We clean, analyse and present your data in structured Excel workbooks, complete with dashboards, formulas and visual summaries.',
    points: ['Custom dashboards and pivot tables', 'Clear charts and visual data summaries', 'Designed for confident use by non-technical teams'],
    fit: ['Sales reporting', 'Financial summaries', 'Survey analysis', 'Monthly management reports'], cover: 'executive-green' },
  { path: '/data-analysis-power-bi', icon: 'bi', cat: 'Power BI', title: 'Data Analysis with Power BI', word: 'Power BI reports',
    text: 'Interactive Power BI reports that convert complex datasets into clear, dynamic dashboards for stakeholders at every level.',
    points: ['Interactive filters and drill-down views', 'Direct connection to your live data sources', 'Visual reporting suitable for board-level review'],
    fit: ['Executive overviews', 'Operations monitoring', 'Revenue analysis', 'KPI scorecards'], cover: 'revenue-teal' },
]

// img = file name in /public/work. The first six are the featured projects.
const work = [
  { img: 'executive-green', t: 'Crestline Group', d: 'Revenue dashboard', c: 'Excel' },
  { img: 'sparkpr', t: 'Sparkpr', d: 'Investor deck', c: 'Google Slides' },
  { img: 'marquis', t: 'Marquis', d: 'Technology deck', c: 'PowerPoint' },
  { img: 'revenue-dark', t: 'Pinnacle', d: 'Analyst performance report', c: 'Power BI' },
  { img: 'dryden', t: 'Dryden Designs', d: 'Brand presentation', c: 'PowerPoint' },
  { img: 'finance-night', t: 'Financial overview', d: 'Executive finance dashboard', c: 'Excel' },
  { img: 'intersection', t: 'Intersection Electric', d: 'Topic presentation', c: 'Google Slides' },
  { img: 'revenue-teal', t: 'Revenue performance', d: 'Channel and region report', c: 'Power BI' },
  { img: 'hometrust', t: 'HomeTrust', d: 'Real estate deck', c: 'PowerPoint' },
  { img: 'commerce-violet', t: 'Commerce overview', d: 'Orders and cash flow report', c: 'Power BI' },
  { img: 'capital-deck', t: 'Capital formation', d: 'Growth strategy deck', c: 'PowerPoint' },
  { img: 'manufacturing', t: 'Operations and manufacturing', d: 'Production quality report', c: 'Power BI' },
  { img: 'health-deck', t: 'Health awareness', d: 'Educational presentation', c: 'Google Slides' },
  { img: 'cashflow', t: 'Revenue and expenses', d: 'Cash flow dashboard', c: 'Excel' },
  { img: 'performance', t: 'Sales performance', d: 'Key metrics report', c: 'Power BI' },
  { img: 'category-violet', t: 'Category performance', d: 'Quarterly revenue dashboard', c: 'Excel' },
  { img: 'sales-channel', t: 'Sales by channel', d: 'Trend and region dashboard', c: 'Excel' },
]

const steps = [
  { icon: 'brief', t: 'Discovery and briefing', d: 'We review your objectives, audience and content, and agree a clear plan before any design work begins.' },
  { icon: 'build', t: 'Design and development', d: 'You receive early drafts and defined review stages, so every detail can be assessed and refined.' },
  { icon: 'deliver', t: 'Delivery and support', d: 'We supply final files that are ready to use and remain available to make sure you are confident with the result.' },
]

const stats = [
  { n: 700, s: '+', l: 'Presentations delivered' },
  { n: 98, s: '%', l: 'Client satisfaction rate' },
  { n: 6, s: '+', l: 'Years of professional experience' },
  { n: 4.9, s: '', l: 'Average rating from 400+ reviews' },
]

const reviews = [
  { q: "Truly EXCELLED, exceeding expectations in presentation design and delivering in RECORD time! We've completed 29 deals together now, and his commitment to speed and quality never fails to impress. Great job AGAIN.", r: 5, a: 'matt_j_mfg', l: 'United States' },
  { q: 'Absolutely outstanding work! I needed multiple presentations redesigned in a very short amount of time, and the result exceeded all my expectations. Comm was smooth, professional, and friendly throughout the process.', r: 5, a: 'yasemingltekin', l: 'Switzerland' },
]

export default {
  services: services.map(s => ({ ...s, ...serviceSeo[s.path] })), work, steps, stats, reviews, posts, seo, legal,
  site: { email: 'info@hashtarg.com', whatsapp: '', waLabel: 'WhatsApp us', waText: 'Hello Hashtarg, I would like to discuss a project.', footer: 'Presentation design and data analysis for businesses worldwide.', book: 'Schedule a consultation', quote: 'Get a quote',
    linkedin: 'https://www.linkedin.com/company/hashtarg/', instagram: 'https://www.instagram.com/_hashtarg_', facebook: 'https://www.facebook.com/profile.php?id=61592447143190', x: 'https://x.com/_hashtarg_' },
  hero: { title: 'Sharpen your message. Hit your target.', hot: 'target.', before: 'We design and deliver', after: 'for businesses, consultants and corporate teams.', second: 'View our work', rating: '4.9', t1: 'from 400+ reviews', t2: '700+ presentations delivered', t3: 'Established in 2020' },
  home: { services: 'Presentation design and data analysis services', servicesText: 'Four specialised services, delivered by one team to a single professional standard.',
    compare: 'From raw data to a clear business case', compareText: 'Scattered figures settle into order, and order becomes a message your audience can act on.', flow: ['Collected: Exports, spreadsheets and reports brought together in one place.', 'Verified: Duplicates, gaps and inconsistent entries found and corrected.', 'Presented: One clear result, designed for the people who decide.'],
    work: 'Selected projects', story: 'A structured process, from data to decision.', reviews: 'Trusted by returning clients', score: '4.9', scoreText: 'Average rating from more than 400 client reviews on Fiverr.' },
  cta: { title: 'Discuss your next presentation or report.', hot: 'report.', text: 'Share your requirements and we will recommend the appropriate format, scope and timeline. The initial consultation is free of charge.' },
  about: { title: 'A specialist studio for presentations and data', hot: 'data', text: 'We help businesses, consultants and teams present complex information clearly, accurately and persuasively.', heading: 'Established in 2020 and built on client work', img: 'dryden', owner: '/owner.webp', ownerName: '', ownerRole: 'Founder, Hashtarg', more: 'About Hashtarg',
    body: 'Hashtarg was founded in 2020 as an independent practice on Fiverr, in response to a common problem: most business reports answered the question, but few explained the story behind the figures.\n\nSince then, we have delivered hundreds of presentation and data projects for clients in finance, consulting, education and retail, ranging from first-time founders to established corporate teams.\n\nToday, Hashtarg is a dedicated team of presentation designers and data analysts. We apply the same standards and attention to detail to every engagement, regardless of its size.' },
  pages: { services: 'Professional presentation and data services', servicesHot: 'services', servicesText: 'Select the format your audience requires. We manage the narrative, structure, analysis and design.',
    portfolio: 'Our presentation and data portfolio', portfolioHot: 'portfolio', portfolioText: 'A selection of presentations and dashboards delivered for clients in finance, consulting, education and retail.',
    contact: 'Contact our team', contactHot: 'team', contactText: 'Send us a message about your project, or schedule a consultation at a time that suits you.',
    quote: 'Get a quote for your project', quoteHot: 'quote', quoteText: 'Tell us what you need and we will reply with a clear scope, timeline and price.',
    blog: 'Insights on presentations and data', blogHot: 'data', blogText: 'Practical guidance on presentation design, Excel, Power BI and data storytelling, written by the Hashtarg team.',
    book: 'Schedule a consultation', bookHot: 'consultation', bookText: 'A focused discussion of your requirements, with a recommendation on format, scope and timeline.', process: 'How we work' },
}
