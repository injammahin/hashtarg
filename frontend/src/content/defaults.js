import posts from './posts.js'
import legal from './legal.js'
import { seo, serviceSeo } from './seo.js'

// Original website content. The database was filled from this. It is used when the API cannot be reached, and by "Restore original".
const services = [ // titles, descriptions and questions for search engines are added from seo.js
  { path: '/raw-data-to-boardroom-deck', icon: 'flow', cat: 'Data to deck', title: 'Raw Data to Boardroom Deck', word: 'boardroom decks from raw data',
    text: 'The full journey in one project: we clean and analyse your data, shape the story and design a finished presentation for the boardroom.',
    points: ['We make sense of the data: cleaned, analysed and checked for what matters', 'We build the story: the findings become one clear message for your audience', 'We design the deck: a polished, on-brand presentation ready for the boardroom'],
    fit: ['Board and investor meetings', 'Quarterly business reviews', 'Client proposals', 'Research findings'], cover: '/photos/boardroom.webp' },
  { path: '/powerpoint-presentation', icon: 'deck', cat: 'PowerPoint', title: 'PowerPoint Presentation', word: 'PowerPoint presentations',
    text: 'Story-led, on-brand PowerPoint presentations, fully editable and ready to present or print.',
    points: ['Custom slide design aligned with your brand guidelines', 'A structured narrative from introduction to conclusion', 'Files prepared for both presentation and print'],
    fit: ['Investor and pitch presentations', 'Company profiles', 'Sales presentations', 'Conference presentations'], cover: 'marquis' },
  { path: '/google-slides-presentation', icon: 'slides', cat: 'Google Slides', title: 'Google Slides Presentation', word: 'Google Slides presentations',
    text: 'Shareable Google Slides presentations that your team can edit and present from any device.',
    points: ['Fully editable and shareable through Google Drive', 'Layouts optimised for screen and projector', 'Efficient turnaround with no compromise on quality'],
    fit: ['Corporate templates', 'Training materials', 'Client proposals', 'Workshop presentations'], cover: 'sparkpr' },
  { path: '/data-analysis-excel', icon: 'sheet', cat: 'Excel', title: 'Data Analysis with Excel', word: 'Excel dashboards',
    text: 'Clean data, clear charts and easy-to-use dashboards in an editable Excel workbook.',
    points: ['Custom dashboards and pivot tables', 'Clear charts and visual data summaries', 'Designed for confident use by non-technical teams'],
    fit: ['Sales reporting', 'Financial summaries', 'Survey analysis', 'Monthly management reports'], cover: 'executive-green' },
  { path: '/data-analysis-power-bi', icon: 'bi', cat: 'Power BI', title: 'Data Analysis with Power BI', word: 'Power BI reports',
    text: 'Interactive Power BI reports with filters, drill-downs and live data connections.',
    points: ['Interactive filters and drill-down views', 'Direct connection to your live data sources', 'Visual reporting suitable for board-level review'],
    fit: ['Executive overviews', 'Operations monitoring', 'Revenue analysis', 'KPI scorecards'], cover: 'revenue-teal' },
  // A separate service: shown in its own section, with its own process. Its texts do not mention the presentation and data services.
  { path: '/custom-web-portals', icon: 'portal', cat: 'Web portals', title: 'Custom Web Portals', word: 'custom web portals', own: true,
    text: 'Secure, branded portals connected directly to your database. Your team logs in, picks a date range, sees the numbers that matter and exports what they need.',
    points: ['Metrics agreed with you before we build', 'Filters by date, location, team or category', 'One-click data export', 'Secure logins with access levels', 'Your own branding, on desktop and mobile'],
    fit: ['Sales and revenue tracking', 'Operations across several locations', 'Team and branch performance', 'Customer and order records'], cover: '/photos/laptop-dashboard.webp',
    steps: ['Discovery: We agree the metrics, users and data sources.', 'Design: You approve a clickable preview before we build.', 'Build and connect: We link your database and test the figures with you.', 'Launch and support: We provide training, hosting and maintenance.', 'AI rollout (optional): We test the assistant on real questions before release.'] },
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
  { icon: 'brief', t: 'Brief', d: 'We learn the goal, the audience and what you already have.' },
  { icon: 'build', t: 'Build', d: 'We analyse the data, shape the story and design the work.' },
  { icon: 'deliver', t: 'Deliver', d: 'We refine it with your feedback and hand over ready-to-use files.' },
]

const stats = [
  { icon: 'delivered', n: 750, s: '+', l: 'Presentation and data projects delivered' },
  { icon: 'satisfied', n: 99, s: '%', l: 'Client satisfaction' },
  { icon: 'rating', n: 410, s: '+', l: 'Client reviews on Fiverr' },
  { icon: 'experience', n: 6, s: '+', l: 'Years of turning data into decisions' },
]

const reviews = [
  { q: "Truly EXCELLED, exceeding expectations in presentation design and delivering in RECORD time! We've completed 29 deals together now, and his commitment to speed and quality never fails to impress. Great job AGAIN.", r: 5, a: 'matt_j_mfg', l: 'United States' },
  { q: 'Absolutely outstanding work! I needed multiple presentations redesigned in a very short amount of time, and the result exceeded all my expectations. Comm was smooth, professional, and friendly throughout the process.', r: 5, a: 'yasemingltekin', l: 'Switzerland' },
]

export default {
  services: services.map(s => ({ ...s, ...serviceSeo[s.path] })), work, steps, stats, reviews, posts, seo, legal,
  site: { email: 'info@hashtarg.com', whatsapp: '', waLabel: 'WhatsApp us', waText: 'Hello Hashtarg, I would like to discuss a project.', footer: 'From raw data to boardroom deck. Data analysis, presentation design and custom web portals for businesses worldwide.', book: 'Schedule a consultation', quote: 'Get a quote',
    footTitle: 'Have a presentation, report or portal to prepare?', footText: 'Tell us about your project and receive a clear scope and timeline.', askTitle: 'Not sure where to begin?', askText: 'Discuss your project with us for 30 minutes, free of charge.', askBtn: 'Choose a time',
    linkedin: 'https://www.linkedin.com/company/hashtarg/', instagram: 'https://www.instagram.com/_hashtarg_', facebook: 'https://www.facebook.com/profile.php?id=61592447143190', x: 'https://x.com/_hashtarg_' },
  hero: { title: 'Sharpen your message. Hit your target.', hot: 'target.', before: 'From raw data to boardroom deck. We deliver', after: 'One team for the analysis, the story and the slides.', second: 'View our work', rating: '4.9', t1: 'from 410+ reviews', t2: '750+ projects delivered', t3: 'Established in 2020' },
  home: { services: 'Presentations and data analysis', servicesText: 'Use our services separately or together. Most projects are delivered within 48 to 72 hours, with three rounds of revisions included.',
    compare: 'One team for the analysis, the story and the slides', compareText: 'Most providers do either data analysis or presentation design. With us you explain the project once, and the numbers never have to survive a handover.', flow: ['Analyse: We make sense of the data. We clean it, analyse it and find what matters.', 'Story: We build the story, turning the findings into a clear message for your audience.', 'Design: We design the deck, polished, on brand and ready for the boardroom.'],
    help: 'Who we help', helpText: 'Businesses, consultants and teams, from first-time founders to established corporate teams, mostly in finance, consulting, education and retail. They usually come to us with:',
    helpList: ['Data they do not have the time or skills to make sense of', 'An important board, investor or client presentation coming up', 'Slides that do not reflect the quality of their work', 'Information locked in a database that their team cannot easily reach'],
    portalTag: 'New service', portalLine: 'Your business data, in one place, without the database queries.', portalBtn: 'Explore web portals', portalAi: 'Optional extra: AI Chat Assistant', portalAiText: 'Users ask questions in plain English and get quick answers from their own data, inside the same portal. It is added as a later phase if you want it.',
    work: 'Selected projects', workBtn: 'View all projects', story: 'How we work: brief, build, deliver.', reviews: 'Trusted by returning clients', score: '4.9', scoreText: 'Average rating from more than 410 client reviews on Fiverr.',
    faq: 'Frequently asked questions', faqText: 'Another question? Ask us in a free consultation.' },
  cta: { title: 'Hand us the hard part.', hot: 'hard part.', text: 'Tell us about your project, and we will give you something you are proud to present. We confirm the scope and timeline before we start, and the initial consultation is free of charge.',
    points: ['Most projects delivered within 48 to 72 hours', 'Three rounds of revisions included', 'Timeline confirmed before we start'], form: 'Tell us about your project', formText: 'Three short details are enough to begin.', formBtn: 'Send enquiry', thanks: 'Thank you. We have your enquiry.', thanksText: 'We will reply by email. To speak sooner, choose a time that suits you.' },
  // Headings shown on every service page.
  servicePage: { included: 'What is included', apps: 'Typical applications', appsText: 'Select an application to request a quotation.', work: '{service} projects', workBtn: 'View all projects', related: 'Related articles', relatedBtn: 'All articles', next: 'Next service', explore: 'Explore {service}' },
  about: { title: 'A data and presentation agency', hot: 'agency', text: 'Clients come to us with messy data, rough ideas or an important meeting ahead, and we give them something clear, accurate and ready to use.', heading: 'Established in 2020 and built on client work', img: 'dryden', owner: '/owner.webp', ownerName: '', ownerRole: 'Founder, Hashtarg', more: 'About Hashtarg',
    body: 'Hashtarg was founded in 2020 as a data and presentation agency. Most providers do either data analysis or presentation design, so a client who needs both has to hire two people, explain the project twice and hope the numbers survive the handover. We do both under one roof.\n\nSince then, we have delivered more than 750 presentation and data analysis projects for businesses, consultants and teams in finance, consulting, education and retail, from first-time founders to established corporate teams.\n\nToday we also build custom web portals that put a business\'s data in one place. Our promise stays the same: hand us the hard part, and we give you something you are proud to present.' },
  pages: { services: 'Presentation, data and web portal services', servicesHot: 'services', servicesText: 'Use our services separately or together, or let one team take your data all the way to a boardroom deck.',
    portfolio: 'Our presentation and data portfolio', portfolioHot: 'portfolio', portfolioText: 'A selection of presentations and dashboards delivered for clients in finance, consulting, education and retail.',
    contact: 'Contact our team', contactHot: 'team', contactText: 'Send us a message about your project, or schedule a consultation at a time that suits you.',
    quote: 'Get a quote for your project', quoteHot: 'quote', quoteText: 'Tell us what you need and we will reply with a clear scope, timeline and price.',
    blog: 'Insights on presentations and data', blogHot: 'data', blogText: 'Practical guidance on presentation design, Excel, Power BI and data storytelling, written by the Hashtarg team.',
    book: 'Schedule a consultation', bookHot: 'consultation', bookText: 'A focused discussion of your requirements, with a recommendation on format, scope and timeline.', process: 'How we work' },
}
