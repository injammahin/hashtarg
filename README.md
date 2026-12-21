# Hashtarg website

```bash
npm install
npm run dev      # local development
npm run build    # production build in /dist, including static HTML for search engines
```

## Before going live

1. Copy `.env.example` to `.env` and set `VITE_LEAD_ENDPOINT`. Without it, quotations, enquiries and bookings stay in the visitor's browser.
2. Optional: set `VITE_GA_ID`, `VITE_GOOGLE_VERIFY` and `VITE_BING_VERIFY`.
3. Upload the contents of `/dist`. The host must serve `folder/index.html` for each address and `404.html` for unknown ones. `/admin` and its sub-pages must return `index.html`.
4. Submit `https://hashtarg.com/sitemap.xml` in Google Search Console and Bing Webmaster Tools.

## Where things are

- Original content: `src/content/defaults.js`, `posts.js`, `seo.js`, `legal.js`. Admin edits are kept in the browser until a backend is connected.
- Leads: `src/lead.js` (delivery, visit source, analytics) and `src/booking/store.js` (data layer for the backend).
- Static pages, sitemap, feed: `prerender.js`.
