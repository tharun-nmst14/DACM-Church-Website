import { useState } from 'react'
import { ArrowUpRight, Menu, X } from 'lucide-react'
import { Link, NavLink } from 'react-router-dom'
import { navigationLinks } from '../data/navigation.js'

export default function SiteHeader({ copy, lang, onLanguageChange }) {
  const [menuOpen, setMenuOpen] = useState(false)

  return (
    <header className="site-header">
      <div className="header-inner container">
        <button
          className="menu-toggle"
          type="button"
          aria-label={menuOpen ? copy.nav.closeMenu : copy.nav.menu}
          aria-expanded={menuOpen}
          onClick={() => setMenuOpen(!menuOpen)}
        >
          {menuOpen ? <X size={23} /> : <Menu size={23} />}
        </button>
        <Link className="brand" to="/" aria-label={`${copy.brand.name} home`} onClick={() => setMenuOpen(false)}>
          <span className="brand-mark"><span>✝</span><i /></span>
          <span className="brand-copy"><strong>{copy.brand.name}</strong><small>{copy.brand.location}</small></span>
        </Link>
        <div className="header-language language-switch" aria-label={copy.nav.language}>
          <button type="button" className={lang === 'en' ? 'selected' : ''} aria-pressed={lang === 'en'} onClick={() => onLanguageChange('en')}>EN</button>
          <span aria-hidden="true">/</span>
          <button type="button" className={lang === 'te' ? 'selected' : ''} aria-pressed={lang === 'te'} onClick={() => onLanguageChange('te')}>తెలుగు</button>
        </div>
        <nav className={`main-nav ${menuOpen ? 'is-open' : ''}`} aria-label={copy.nav.navigation}>
          {navigationLinks.map(([key, path]) => (
            <NavLink
              key={key}
              to={path}
              end={path === '/'}
              onClick={() => setMenuOpen(false)}
              className={({ isActive }) => isActive ? 'nav-link active' : 'nav-link'}
            >
              {copy.nav[key]}
            </NavLink>
          ))}
          <Link to="/contact" className="button button-small button-red" onClick={() => setMenuOpen(false)}>
            {copy.nav.visit}<ArrowUpRight size={15} />
          </Link>
        </nav>
      </div>
    </header>
  )
}
