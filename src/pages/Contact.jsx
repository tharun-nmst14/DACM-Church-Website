import { useState } from 'react'
import { ArrowRight, ArrowUpRight, BookOpen, Clock3, MapPin } from 'lucide-react'
import { images } from '../data/siteData.js'
import ContactDetail from '../components/ContactDetail.jsx'
import PageHero from '../components/PageHero.jsx'

export default function Contact({ copy }) {
  const [submitted, setSubmitted] = useState(false)

  return (
    <>
      <PageHero image={images.worship} eyebrow={copy.contact.eyebrow} title={copy.contact.title} />
      <section className="section section-ivory">
        <div className="container">
          <div className="section-intro contact-intro"><p>{copy.contact.intro}</p><span className="sample-badge">{copy.common.sampleContent}</span></div>
          <div className="contact-grid">
            <div className="contact-details">
              <ContactDetail label={copy.contact.addressLabel} value={copy.contact.address} icon={<MapPin />} />
              <ContactDetail label={copy.contact.phoneLabel} value={copy.contact.phone} icon={<Clock3 />} />
              <ContactDetail label={copy.contact.emailLabel} value={copy.contact.email} icon={<BookOpen />} />
            </div>
            <form className="contact-form" onSubmit={(event) => { event.preventDefault(); setSubmitted(true) }}>
              <h2>{copy.contact.formTitle}</h2>
              <label>{copy.contact.name}<input name="name" autoComplete="name" placeholder={copy.contact.name} /></label>
              <label>{copy.contact.emailField}<input name="email" type="email" autoComplete="email" placeholder={copy.contact.emailField} /></label>
              <label>{copy.contact.message}<textarea name="message" rows="4" placeholder={copy.contact.message} /></label>
              <button type="submit" className="button button-navy">{copy.contact.send}<ArrowRight size={17} /></button>
              <p className="form-note" role="status">{submitted ? copy.contact.formSuccess : copy.contact.formNote}</p>
            </form>
          </div>
          <div className="map-section">
            <div className="map-heading"><div><h2>{copy.contact.mapTitle}</h2><p className="map-address">{copy.contact.address}</p></div><a className="text-link" href="https://www.google.com/maps/search/?api=1&query=RW6V%2B5W%20Gudoor%2C%20Telangana" target="_blank" rel="noreferrer">{copy.contact.mapLink}<ArrowUpRight size={16} /></a></div>
            <iframe title={copy.contact.mapTitle} src="https://maps.google.com/maps?q=RW6V%2B5W%20Gudoor%2C%20Telangana&t=&z=15&ie=UTF8&iwloc=&output=embed" loading="lazy" referrerPolicy="no-referrer-when-downgrade" />
          </div>
        </div>
      </section>
    </>
  )
}
