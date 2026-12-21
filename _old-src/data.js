import { faDisplay, faChartPie, faTableCells, faChartLine } from '@fortawesome/free-solid-svg-icons'

export const services = [
  { slug: 'powerpoint', icon: faDisplay, title: 'PowerPoint Presentations', short: 'Investor decks, keynotes and sales pitches designed to persuade.', points: ['Custom master templates', 'Pitch & investor decks', 'Animated keynote slides', 'Infographics & icons'] },
  { slug: 'google-slides', icon: faChartPie, title: 'Google Slides', short: 'Collaborative, cloud-ready decks your whole team can edit.', points: ['Brand-aligned themes', 'Team-friendly layouts', 'Education & training decks', 'Fast turnaround'] },
  { slug: 'excel', icon: faTableCells, title: 'Data Analysis — Excel', short: 'Clean data, smart formulas and dashboards that summarise at a glance.', points: ['Data cleaning & modelling', 'Pivot tables & formulas', 'Interactive dashboards', 'Automated reports'] },
  { slug: 'power-bi', icon: faChartLine, title: 'Data Analysis — Power BI', short: 'Interactive reports that turn raw numbers into decisions.', points: ['Data modelling & DAX', 'Interactive visuals', 'KPI scorecards', 'Scheduled refresh'] },
]

export const stats = [
  { n: 700, s: '+', l: 'Presentations delivered' },
  { n: 98, s: '%', l: 'Client satisfaction' },
  { n: 6, s: '+', l: 'Years of experience' },
  { n: 4.9, s: '★', l: 'Rating from 400+ reviews' },
]

export const work = [
  { t: 'Series A Investor Deck', c: 'PowerPoint', y: '2026' },
  { t: 'Retail Sales Dashboard', c: 'Power BI', y: '2026' },
  { t: 'Annual Impact Report', c: 'Google Slides', y: '2025' },
  { t: 'Finance KPI Tracker', c: 'Excel', y: '2025' },
  { t: 'Product Launch Keynote', c: 'PowerPoint', y: '2025' },
  { t: 'Logistics Ops Report', c: 'Power BI', y: '2024' },
]

export const reviews = [
  { q: 'The deck they built helped us close our seed round. Every slide had a purpose.', a: 'Startup Founder', l: 'New York, USA' },
  { q: 'Our Power BI report went from confusing to crystal clear. Our board loved it.', a: 'Operations Director', l: 'Toronto, Canada' },
  { q: 'Fast, precise and genuinely creative. Hashtarg is now our go-to studio.', a: 'Marketing Lead', l: 'London, UK' },
]

export const posts = [
  { t: 'The 10-20-30 rule is dead. Here is what works now.', c: 'Presentations', d: 'Dec 2026', r: '5 min' },
  { t: 'Five Power BI visuals executives actually read', c: 'Data', d: 'Nov 2026', r: '7 min' },
  { t: 'How to tell a story with a spreadsheet', c: 'Excel', d: 'Oct 2026', r: '6 min' },
  { t: 'Designing a pitch deck investors remember', c: 'Presentations', d: 'Sep 2026', r: '8 min' },
  { t: 'Google Slides vs PowerPoint: picking the right tool', c: 'Tools', d: 'Aug 2026', r: '4 min' },
  { t: 'Dashboard colour: less is always more', c: 'Design', d: 'Jul 2026', r: '5 min' },
]

export const jobs = [
  { t: 'Senior Presentation Designer', type: 'Remote · Full-time' },
  { t: 'Power BI Analyst', type: 'Remote · Contract' },
  { t: 'Visual Storytelling Intern', type: 'Remote · Part-time' },
]
