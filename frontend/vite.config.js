import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import prerender from './prerender.js'
// The Laravel backend answers these addresses, so the website and the API share one origin during development.
const proxy = Object.fromEntries(['/api', '/sanctum', '/storage'].map(p => [p, 'http://127.0.0.1:8000']))
export default defineConfig({ plugins: [react(), prerender()], server: { proxy }, preview: { proxy } })
