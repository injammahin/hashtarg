import React from 'react'
import ReactDOM from 'react-dom/client'
import { BrowserRouter } from 'react-router-dom'
import App from './App'
import { loaded } from './content/content'
import 'lenis/dist/lenis.css'
import './index.css'
// Images and videos on the public pages cannot be saved with a right click or dragged out of the page. The admin panel is not affected.
const guarded = e => !location.pathname.startsWith('/admin') && e.target.closest?.('img, video, picture, svg, .ba, .reel-screen')
document.addEventListener('contextmenu', e => guarded(e) && e.preventDefault())
document.addEventListener('dragstart', e => guarded(e) && e.preventDefault())

const start = () => ReactDOM.createRoot(document.getElementById('root')).render(<BrowserRouter><App /></BrowserRouter>)
// Blog pages arrive from search engines already written in HTML, so that text stays visible until the page code and the articles are ready.
location.pathname.startsWith('/blog') ? Promise.all([import('./blog/Blog'), Promise.race([loaded, new Promise(r => setTimeout(r, 3000))])]).then(start, start) : start()
