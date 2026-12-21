import React from 'react'
import ReactDOM from 'react-dom/client'
import { BrowserRouter } from 'react-router-dom'
import App from './App'
import 'lenis/dist/lenis.css'
import './index.css'
const start = () => ReactDOM.createRoot(document.getElementById('root')).render(<BrowserRouter><App /></BrowserRouter>)
// Blog pages arrive from search engines already written in HTML, so that text stays visible until the page code is ready.
location.pathname.startsWith('/blog') ? import('./blog/Blog').then(start, start) : start()
