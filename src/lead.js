// LEADS. Where requests go, and how each visitor arrived.
// Set VITE_LEAD_ENDPOINT in .env to receive every quotation, enquiry and booking by email straight away,
// using any form service that accepts JSON (for example Formspree). Without it they stay in the visitor's browser.
const ENDPOINT = import.meta.env.VITE_LEAD_ENDPOINT || '', K = 'hashtarg.visit'
export const live = !!ENDPOINT

// Remembers the first page, the referring site and campaign tags for the length of the visit.
export function visit() {
  try {
    const old = JSON.parse(sessionStorage.getItem(K)); if (old) return old
    const q = new URLSearchParams(location.search), utm = ['source', 'medium', 'campaign', 'term'].map(k => q.get('utm_' + k)).filter(Boolean).join(' / ').slice(0, 200)
    let ref = ''; try { const h = new URL(document.referrer).hostname; if (h !== location.hostname) ref = h } catch { /* opened directly */ }
    const v = { first: location.pathname, from: utm || (q.has('gclid') ? 'Google Ads' : '') || ref || 'Direct' }
    sessionStorage.setItem(K, JSON.stringify(v)); return v
  } catch { return { first: location.pathname, from: 'Unknown' } }
}
export const origin = () => ({ ...visit(), page: location.pathname })

// Sends one request to the form service. Throws when it was not accepted, so the visitor sees an error and can try again.
export async function deliver(kind, data) {
  if (ENDPOINT) {
    const flat = Object.fromEntries(Object.entries(data).filter(([, v]) => v !== '' && v != null).map(([k, v]) => [k, Array.isArray(v) ? v.join(', ') : v]))
    const r = await fetch(ENDPOINT, { method: 'POST', headers: { 'Content-Type': 'application/json', Accept: 'application/json' }, body: JSON.stringify({ _subject: `New ${kind} from ${data.name}`, type: kind, ...flat }) })
    if (!r.ok) throw new Error('not delivered')
  }
  track('generate_lead', { lead_type: kind })
}

// ANALYTICS. Off unless VITE_GA_ID is set, and loaded only after the visitor accepts it.
const CK = 'hashtarg.consent'
export const GA = import.meta.env.VITE_GA_ID || ''
export const consent = () => { try { return localStorage.getItem(CK) } catch { return 'no' } }
export const answer = v => { try { localStorage.setItem(CK, v) } catch { /* storage blocked */ } startAnalytics() }
export function startAnalytics() {
  if (!GA || window.gtag || consent() !== 'yes') return
  window.dataLayer = window.dataLayer || []; window.gtag = function () { window.dataLayer.push(arguments) }
  window.gtag('js', new Date()); window.gtag('config', GA)
  document.head.append(Object.assign(document.createElement('script'), { async: true, src: `https://www.googletagmanager.com/gtag/js?id=${GA}` }))
}
export const track = (name, p) => window.gtag?.('event', name, p)
