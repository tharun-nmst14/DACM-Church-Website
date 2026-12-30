import { useEffect, useState } from 'react'
import { BrowserRouter, Route, Routes } from 'react-router-dom'
import ScrollToTop from './components/ScrollToTop.jsx'
import SiteFooter from './components/SiteFooter.jsx'
import SiteHeader from './components/SiteHeader.jsx'
import { content } from './data/siteData.js'
import About from './pages/About.jsx'
import Contact from './pages/Contact.jsx'
import Events from './pages/Events.jsx'
import Gallery from './pages/Gallery.jsx'
import Home from './pages/Home.jsx'
import Leadership from './pages/Leadership.jsx'
import Ministries from './pages/Ministries.jsx'
import NotFound from './pages/NotFound.jsx'

export default function App() {
  const [lang, setLang] = useState(() => localStorage.getItem('dacm-language') || 'en')
  const copy = content[lang] || content.en

  useEffect(() => {
    document.documentElement.lang = lang
  }, [lang])

  function changeLanguage(nextLanguage) {
    setLang(nextLanguage)
    localStorage.setItem('dacm-language', nextLanguage)
  }

  return (
    <BrowserRouter>
      <ScrollToTop />
      <div className={`site-shell ${lang === 'te' ? 'telugu' : ''}`}>
        <SiteHeader copy={copy} lang={lang} onLanguageChange={changeLanguage} />
        <main>
          <Routes>
            <Route path="/" element={<Home copy={copy} />} />
            <Route path="/about" element={<About copy={copy} />} />
            <Route path="/leadership" element={<Leadership copy={copy} />} />
            <Route path="/ministries" element={<Ministries copy={copy} />} />
            <Route path="/events" element={<Events copy={copy} />} />
            <Route path="/gallery" element={<Gallery copy={copy} />} />
            <Route path="/contact" element={<Contact copy={copy} />} />
            <Route path="*" element={<NotFound copy={copy} />} />
          </Routes>
        </main>
        <SiteFooter copy={copy} />
      </div>
    </BrowserRouter>
  )
}
