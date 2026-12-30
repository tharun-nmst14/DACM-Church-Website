import { Link } from 'react-router-dom'
import { navigationLinks } from '../data/navigation.js'

export default function SiteFooter({ copy }) {
  return (
    <footer className="site-footer">
      <div className="footer-accent" />
      <div className="container footer-main">
        <div className="footer-brand">
          <Link className="brand brand-light" to="/">
            <span className="brand-mark"><span>✝</span><i /></span>
            <span className="brand-copy"><strong>{copy.brand.name}</strong><small>{copy.brand.location}</small></span>
          </Link>
          <p>{copy.footer.tagline}</p>
        </div>
        <div>
          <h3>{copy.footer.explore}</h3>
          <div className="footer-links">
            {navigationLinks.slice(1, 6).map(([key, path]) => <Link to={path} key={key}>{copy.nav[key]}</Link>)}
          </div>
        </div>
        <div>
          <h3>{copy.footer.contact}</h3>
          <p>{copy.contact.address}</p>
          <p>{copy.contact.phone}</p>
          <p>{copy.contact.email}</p>
        </div>
      </div>
      <div className="footer-bottom container">
        <span>© {new Date().getFullYear()} {copy.brand.name}. {copy.footer.rights}</span>
        <span className="footer-disclaimer">{copy.footer.disclaimer}</span>
      </div>
    </footer>
  )
}
