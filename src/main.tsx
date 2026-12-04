import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.tsx'
import { detectLocale, htmlLang } from './i18n/locale'

const locale = detectLocale(window.location.pathname)
document.documentElement.lang = htmlLang(locale)

// A raiz é EN: quem prefere português e cai na raiz vai para /pt/.
if (locale === 'pt' && window.location.pathname === '/') {
  window.location.replace('/pt/')
}

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <App locale={locale} />
  </StrictMode>,
)
