import posts from './posts.js'
import legal from './legal.js'
import { seo, serviceSeo } from './seo.js'

// Original website content. The database was filled from this. It is used when the API cannot be reached, and by "Restore original".
const services = [ // titles, descriptions and questions for search engines are added from seo.js
  { path: '/raw-data-to-boardroom-deck', icon: 'flow', cat: 'Data to deck', title: 'Raw Data to Boardroom Deck', word: 'boardroom decks from raw data',
    text: 'The full journey in one project: we clean and analyse your data, shape the story and design a finished presentation for the boardroom.',
    points: ['We make sense of the data: cleaned, analysed and checked for what matters', 'We build the story: the findings become one clear message for your audience', 'We design the deck: a polished, on-brand presentation ready for the boardroom'],
    about: 'Most organisations have the numbers but not the story. This service takes your spreadsheets, exports and reports, finds what matters and turns it into a clear, persuasive presentation.\n\nIt is designed for leaders who need to present results, request decisions or win support, and who want one team to handle the analysis, the message and the design.',
    fit: ['Board and investor meetings', 'Quarterly business reviews', 'Client proposals', 'Research findings'], cover: '/photos/boardroom.webp' },
  { path: '/powerpoint-presentation', icon: 'deck', cat: 'PowerPoint', title: 'PowerPoint Presentation', word: 'PowerPoint presentations',
    text: 'Story-led, on-brand PowerPoint presentations, fully editable and ready to present or print.',
    points: ['Custom slide design aligned with your brand guidelines', 'A structured narrative from introduction to conclusion', 'Files prepared for both presentation and print'],
    about: 'A PowerPoint presentation is often the first impression your audience has of your business. We design custom, on-brand slides that make your message clear and keep attention from the first slide to the last.\n\nIt is suited to founders, sales teams and executives preparing for investors, clients or conferences, who need a deck that is easy to present and simple to update.',
    fit: ['Investor and pitch presentations', 'Company profiles', 'Sales presentations', 'Conference presentations'], cover: 'marquis' },
  { path: '/google-slides-presentation', icon: 'slides', cat: 'Google Slides', title: 'Google Slides Presentation', word: 'Google Slides presentations',
    text: 'Shareable Google Slides presentations that your team can edit and present from any device.',
    points: ['Fully editable and shareable through Google Drive', 'Layouts optimised for screen and projector', 'Efficient turnaround with no compromise on quality'],
    about: 'Google Slides is the natural choice for teams that work together in the cloud. We create professional presentations and templates that stay fully editable, so your team can update and share them with ease.\n\nIt is suited to companies, trainers and agencies that need consistent, on-brand slides used by many people across the organisation.',
    fit: ['Corporate templates', 'Training materials', 'Client proposals', 'Workshop presentations'], cover: 'sparkpr' },
  { path: '/data-analysis-excel', icon: 'sheet', cat: 'Excel', title: 'Data Analysis with Excel', word: 'Excel dashboards',
    text: 'Clean data, clear charts and easy-to-use dashboards in an editable Excel workbook.',
    points: ['Custom dashboards and pivot tables', 'Clear charts and visual data summaries', 'Designed for confident use by non-technical teams'],
    about: 'Excel holds the data many businesses rely on, but raw sheets rarely give quick answers. We clean and structure your data, then build dashboards, pivot tables and charts that make the numbers easy to read.\n\nIt is suited to managers and finance teams who need reliable reports in a workbook they already know, without technical expertise.',
    fit: ['Sales reporting', 'Financial summaries', 'Survey analysis', 'Monthly management reports'], cover: 'executive-green' },
  { path: '/data-analysis-power-bi', icon: 'bi', cat: 'Power BI', title: 'Data Analysis with Power BI', word: 'Power BI reports',
    text: 'Interactive Power BI reports with filters, drill-downs and live data connections.',
    points: ['Interactive filters and drill-down views', 'Direct connection to your live data sources', 'Visual reporting suitable for board-level review'],
    about: 'Power BI turns data from many sources into live, interactive reports. We connect your data, model it correctly and design dashboards that show performance at a glance and allow deeper analysis when needed.\n\nIt is suited to organisations that want up-to-date reporting for leadership, operations and finance, shared securely across teams.',
    fit: ['Executive overviews', 'Operations monitoring', 'Revenue analysis', 'KPI scorecards'], cover: 'revenue-teal' },
  // A separate service: shown in its own section, with its own process. Its texts do not mention the presentation and data services.
  { path: '/custom-web-portals', icon: 'portal', cat: 'Web portals', title: 'Custom Web Portals', word: 'custom web portals', own: true,
    text: 'Secure, branded portals connected directly to your database. Your team logs in, picks a date range, sees the numbers that matter and exports what they need.',
    points: ['Metrics agreed with you before we build', 'Filters by date, location, team or category', 'One-click data export', 'Secure logins with access levels', 'Your own branding, on desktop and mobile'],
    about: 'When reports and spreadsheets are no longer enough, a custom web portal gives your team one secure place to see the figures that matter, updated from your own data.\n\nIt is suited to businesses with several locations, teams or data sources that need branded, role-based access to their performance on any device.',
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
    linkedin: 'https://www.linkedin.com/company/hashtarg/', instagram: 'https://www.instagram.com/_hashtarg_', facebook: 'https://www.facebook.com/profile.php?id=61592447143190', x: 'https://x.com/_hashtarg_',
    navServices: 'Services', navPortfolio: 'Portfolio', navAbout: 'About', navBlog: 'Blog', navContact: 'Contact', footServices: 'Services', footCompany: 'Company', footContact: 'Contact',
    privacyLink: 'Privacy policy', termsLink: 'Terms and conditions', copyright: 'Hashtarg', freeBtn: 'Free consultation', waAria: 'Contact Hashtarg on WhatsApp',
    consent: 'May we use analytics cookies to understand how this website is used?', decline: 'Decline', accept: 'Accept' },
  // Labels and messages of the forms.
  forms: { name: 'Full name', email: 'Business email', company: 'Company (optional)', back: 'Back', next: 'Continue', viewWork: 'View our work',
    agree: 'By sending this form you accept our [terms](/terms-and-conditions) and [privacy policy](/privacy-policy).', failed: 'Your enquiry could not be sent. Please try again, or write to {email}.' },
  contactPage: { services: 'Services required', details: 'Project details', detailsHint: 'Scope, number of slides or type of data, and deadline', send: 'Send enquiry', sent: 'Thank you, {name}. We have your enquiry and will reply by email.',
    other: 'Other ways to reach us', quoteText: 'Scope, timeline and price', bookText: '30 minutes, free of charge', emailLabel: 'Email' },
  quotePage: { steps: ['Services', 'Scope', 'Timing and budget', 'Your details'],
    q1: 'Which services do you require?', q1Hint: 'Select one or more.', pickError: 'Please select at least one service.',
    q2: 'How large is the project?', q2Hint: 'An estimate is sufficient. Skip anything you are not sure about.', slidesLabel: 'Number of slides', slides: ['Up to 10 slides', '11 to 25 slides', '26 to 50 slides', 'More than 50 slides'],
    dashLabel: 'Number of dashboards', dash: ['One dashboard', 'Two or three dashboards', 'Four or more dashboards'], readyLabel: 'Your content', ready: ['Content is ready: Text and data are final', 'Partly prepared: Some material is available', 'Support needed with content: We help structure and write it'],
    q3: 'When do you need it, and what is the budget?', q3Hint: 'This helps us recommend a suitable scope.', whenLabel: 'Deadline', when: ['Within 3 days', 'Within 1 week', 'Within 2 to 4 weeks', 'Flexible'], budgetLabel: 'Budget', budget: ['Under $250', '$250 to $1,000', '$1,000 to $5,000', 'More than $5,000', 'Not decided'],
    q4: 'Where should we send the quotation?', q4Hint: 'We use these details only to reply to your request.', phone: 'Phone or WhatsApp (optional)', purpose: 'Purpose (optional)', details: 'Project details', detailsHint: 'Audience, objective and any specific requirements', submit: 'Submit request',
    failed: 'Your request could not be sent. Please try again, or write to {email}.',
    summary: 'Your request', count: '{n} of {total}', sumServices: 'Services', sumSize: 'Size', sumContent: 'Content', sumDeadline: 'Deadline', sumBudget: 'Budget', none: 'Not selected', talk: 'Prefer to talk first?',
    after: ['We review your request: Your requirements are read by the people who will do the work.', 'You receive a quotation: It sets out a clear scope, timeline and price.', 'You decide: Work begins only after you approve the quotation.'],
    doneTitle: 'Your request has been received', doneHot: 'received', doneText: 'Thank you, {name}. We will review your requirements and send a quotation to {email}.', ref: 'Reference' },
  bookPage: { steps: ['Service', 'Date and time', 'Your details'], summary: 'Consultation', duration: 'Duration', durationText: '{n} minutes, free of charge', service: 'Service', date: 'Date and time', zone: 'Time zone', none: 'Not selected yet',
    q1: 'Which services do you require?', q1Hint: 'Select one or more.', q2: 'Select a date and time', q2Hint: 'Times are shown in your time zone, {zone}.', calError: 'The calendar could not be loaded.', retry: 'Try again',
    pickDay: 'Select a date to view the available times.', noTimes: 'No times remain on this date. Please select another.', morning: 'Morning', afternoon: 'Afternoon', evening: 'Evening', available: '{n} times available', unavailable: 'unavailable',
    q3: 'Your details', q3Hint: 'We use this information only to prepare for and confirm the meeting.', whatsapp: 'WhatsApp number', phone: 'Phone (optional)', method: 'Preferred meeting method', details: 'Project details (optional)', detailsHint: 'Objective, scope and deadline', submit: 'Confirm booking',
    taken: 'That time is no longer available. Please select another.', failed: 'Your booking could not be saved. Please try again, or write to {email}.',
    doneTitle: 'Consultation requested', doneHot: 'requested', thanks: 'Thank you, {name}', thanksText: 'Your request for {date} at {time} has been recorded. We will contact you at {email} to confirm the meeting.', ref: 'Booking reference', calendar: 'Add to calendar' },
  blogPage: { search: 'Search articles', all: 'All', topics: 'Filter by topic', read: 'Read article', minutes: '{n} min read', noHits: 'No articles match “{q}”.', showAll: 'Show all articles',
    home: 'Home', blog: 'Blog', toc: 'In this article', key: 'Key points', faq: 'Frequently asked questions', byline: 'Written by the Hashtarg team', copy: 'Copy link', copied: 'Link copied', service: 'View the service',
    more: 'Continue reading', allBtn: 'All articles', inlineTitle: 'Would you like this done for you?', inlineText: 'Our team prepares {service} for business clients. Tell us what you need and receive a clear scope and price.',
    missing: 'Article not found', missingText: 'This article may have been moved or renamed.', missingBtn: 'View all articles' },
  // Small labels used across the website.
  labels: { all: 'All', filter: 'Filter projects', before: 'Before', after: 'After', compare: 'Compare before and after', prev: 'Previous project', next: 'Next project', close: 'Close', menu: 'Menu', crumb: 'Breadcrumb',
    lost: 'Page not found', lostText: 'The page may have been moved or renamed.', lostHome: 'Go to the home page', lostServices: 'View our services' },
  hero: { title: 'Sharpen your message. Hit your target.', hot: 'target.', before: 'From raw data to boardroom deck. We deliver', after: 'One team for the analysis, the story and the slides.', second: 'View our work', rating: '4.9', t1: 'from 410+ reviews', t2: '750+ projects delivered', t3: 'Established in 2020' },
  home: { services: 'Presentations and data analysis', servicesText: 'Use our services separately or together. Most projects are delivered within 48 to 72 hours, with three rounds of revisions included.',
    compare: 'One team for the analysis, the story and the slides', compareText: 'Most providers do either data analysis or presentation design. With us you explain the project once, and the numbers never have to survive a handover.', flow: ['Analyse: We make sense of the data. We clean it, analyse it and find what matters.', 'Story: We build the story, turning the findings into a clear message for your audience.', 'Design: We design the deck, polished, on brand and ready for the boardroom.'],
    help: 'Who we help', helpText: 'Businesses, consultants and teams, from first-time founders to established corporate teams, mostly in finance, consulting, education and retail. They usually come to us with:',
    helpList: ['Data they do not have the time or skills to make sense of', 'An important board, investor or client presentation coming up', 'Slides that do not reflect the quality of their work', 'Information locked in a database that their team cannot easily reach'],
    portalTag: 'New service', portalLine: 'Your business data, in one place, without the database queries.', portalBtn: 'Explore web portals', portalAi: 'Optional extra: AI Chat Assistant', portalAiText: 'Users ask questions in plain English and get quick answers from their own data, inside the same portal. It is added as a later phase if you want it.',
    work: 'Selected projects', workBtn: 'View all projects', story: 'How we work: brief, build, deliver.', reviews: 'Trusted by returning clients', score: '4.9', scoreText: 'Average rating from more than 410 client reviews on Fiverr.',
    faq: 'Frequently asked questions', faqText: 'Another question? Ask us in a free consultation.' },
  cta: { nameLabel: 'Name', serviceLabel: 'Service', detailsLabel: 'What do you need?', detailsHint: 'For example: a 15-slide investor deck by 20 March', title: 'Hand us the hard part.', hot: 'hard part.', text: 'Tell us about your project, and we will give you something you are proud to present. We confirm the scope and timeline before we start, and the initial consultation is free of charge.',
    points: ['Most projects delivered within 48 to 72 hours', 'Three rounds of revisions included', 'Timeline confirmed before we start'], form: 'Tell us about your project', formText: 'Three short details are enough to begin.', formBtn: 'Send enquiry', thanks: 'Thank you. We have your enquiry.', thanksText: 'We will reply by email. To speak sooner, choose a time that suits you.' },
  // Headings shown on every service page.
  servicePage: { aboutTag: 'About this service', about: 'What {service} is for', aboutBtn: 'Discuss your project', facts: 'Why clients choose us', included: 'What is included', apps: 'Typical applications', appsText: 'Select an application to request a quotation.', work: '{service} projects', workBtn: 'View all projects', related: 'Related articles', relatedBtn: 'All articles', next: 'Next service', explore: 'Explore {service}' },
  about: { title: 'A data and presentation agency', hot: 'agency', text: 'Clients come to us with messy data, rough ideas or an important meeting ahead, and we give them something clear, accurate and ready to use.', heading: 'Established in 2020 and built on client work', img: 'dryden', owner: '/owner.webp', ownerName: '', ownerRole: 'Founder, Hashtarg', more: 'About Hashtarg',
    body: 'Hashtarg was founded in 2020 as a data and presentation agency. Most providers do either data analysis or presentation design, so a client who needs both has to hire two people, explain the project twice and hope the numbers survive the handover. We do both under one roof.\n\nSince then, we have delivered more than 750 presentation and data analysis projects for businesses, consultants and teams in finance, consulting, education and retail, from first-time founders to established corporate teams.\n\nToday we also build custom web portals that put a business\'s data in one place. Our promise stays the same: hand us the hard part, and we give you something you are proud to present.' },
  pages: { services: 'Presentation, data and web portal services', servicesHot: 'services', servicesText: 'Use our services separately or together, or let one team take your data all the way to a boardroom deck.',
    portfolio: 'Our presentation and data portfolio', portfolioHot: 'portfolio', portfolioText: 'A selection of presentations and dashboards delivered for clients in finance, consulting, education and retail.',
    contact: 'Contact our team', contactHot: 'team', contactText: 'Send us a message about your project, or schedule a consultation at a time that suits you.',
    quote: 'Get a quote for your project', quoteHot: 'quote', quoteText: 'Tell us what you need and we will reply with a clear scope, timeline and price.',
    blog: 'Insights on presentations and data', blogHot: 'data', blogText: 'Practical guidance on presentation design, Excel, Power BI and data storytelling, written by the Hashtarg team.',
    book: 'Schedule a consultation', bookHot: 'consultation', bookText: 'A focused discussion of your requirements, with a recommendation on format, scope and timeline.', process: 'How we work' },
}
