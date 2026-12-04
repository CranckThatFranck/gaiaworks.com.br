import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.tsx'
import { detectLocale, htmlLang, localeFromPath } from './i18n/locale'

const locale = detectLocale(window.location.pathname)
document.documentElement.lang = htmlLang(locale)

// Quem chega na raiz sem preferência salva e não fala português vai para /en.
const onRoot = window.location.pathname === '/'
if (onRoot && locale === 'en' && localeFromPath(window.location.pathname) === 'pt') {
  window.location.replace('/en/')
}

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <App locale={locale} />
  </StrictMode>,
)
