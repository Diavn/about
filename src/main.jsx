import React from 'react'
import ReactDOM from 'react-dom/client'
import App from './App.jsx'
import './index.css'

const root = document.getElementById('root')
const language = new URLSearchParams(window.location.search).get('lang')
const base = import.meta.env.BASE_URL
const isVi = window.location.pathname.replace(/\/index\.html$/, '').replace(/\/$/, '') === base + 'vi'
const desired = language === 'vi' ? base + 'vi/' : language === 'en' ? base : null

if (desired && window.location.pathname !== desired) {
  const url = new URL(window.location.href)
  url.pathname = desired
  url.searchParams.delete('lang')
  window.location.replace(url.href)
} else {
  document.documentElement.lang = isVi ? 'vi' : 'en'
  // The build writes one year into both generated HTML pages so hydration
  // remains deterministic, even across New Year's Day.
  const profileYear = Number(root.dataset.profileYear) || new Date().getUTCFullYear()
  const app = <React.StrictMode><App isVi={isVi} profileYear={profileYear} /></React.StrictMode>
  if (root.hasChildNodes()) ReactDOM.hydrateRoot(root, app)
  else ReactDOM.createRoot(root).render(app)
}
