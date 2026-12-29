import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import prerender from './prerender.js'
// The Laravel backend answers these addresses, so the website and the API share one origin during development.
const proxy = Object.fromEntries(['/api', '/sanctum', '/storage'].map(p => [p, 'http://127.0.0.1:8000']))
// Article texts are long. The first download carries the articles without their text, key points and questions; the full file (posts.js?full) is loaded when needed.
const lean = { name: 'lean-posts', enforce: 'pre', transform(code, id) { if (/content[\\/]subs\.js$/.test(id)) return code.replace(/about: `(?:\\[\s\S]|[^`\\])*`/g, "about: ''")
  if (/content[\\/]posts\.js$/.test(id)) return code.replace(/body: `(?:\\[\s\S]|[^`\\])*`/g, "body: ''").replace(/^(\s+)(key|faq): \[.*\],$/gm, '$1$2: [],') } }
export default defineConfig({ plugins: [lean, react(), prerender()], server: { proxy }, preview: { proxy } })
