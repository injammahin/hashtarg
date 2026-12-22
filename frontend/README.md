# Hashtarg website

```bash
npm install
npm run dev      # local development, needs the backend on port 8000 (see ../backend)
npm run build    # production build in /dist. Start the backend first, so the static HTML for search engines contains the current content
```

## Before going live

1. In `backend/.env`, set `LEADS_EMAIL` and the `MAIL_` values to receive every request by email. All requests are in the admin panel either way.
2. Optional: copy `.env.example` to `.env` and set `VITE_GA_ID`, `VITE_GOOGLE_VERIFY` and `VITE_BING_VERIFY`.
3. Upload the contents of `/dist`. The host must serve `folder/index.html` for each address and `404.html` for unknown ones. `/admin` and its sub-pages must return `index.html`.
4. Serve `/api`, `/sanctum` and `/storage` from the Laravel backend on the same domain, and add that domain to `SANCTUM_STATEFUL_DOMAINS`.
5. Change the administrator password in Admin > Site settings.
6. Submit `https://hashtarg.com/sitemap.xml` in Google Search Console and Bing Webmaster Tools.

## Where things are

- Content: MySQL, read through `src/content/content.js` and `src/api.js`. `src/content/defaults.js` holds the original content, used when the API cannot be reached and by "Restore original".
- Bookings, quotations and enquiries: `src/booking/store.js`, stored in the database and shown in the admin panel.
- `src/lead.js`: visit source, analytics, optional form service.
- Static pages, sitemap, feed: `prerender.js`.
