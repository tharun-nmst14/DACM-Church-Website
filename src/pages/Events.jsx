import { CalendarDays, Clock3, MapPin } from 'lucide-react'
import { images } from '../data/siteData.js'
import PageHero from '../components/PageHero.jsx'

export default function Events({ copy }) {
  return (
    <>
      <PageHero image={images.hero} eyebrow={copy.events.eyebrow} title={copy.events.title} />
      <section className="section section-ivory">
        <div className="container">
          <div className="section-intro"><p>{copy.events.intro}</p><span className="sample-badge">{copy.common.sampleContent}</span></div>
          <div className="events-list">
            {copy.events.events.map((event) => (
              <article className="event-card" key={event.title}>
                <div className="event-date"><span>{copy.events.dateLabel}</span><strong>{event.day}</strong><b>{event.month} {event.year}</b></div>
                <div className="event-details"><span className="event-category">{event.category}</span><h2>{event.title}</h2><p>{event.text}</p><div className="event-meta"><span><Clock3 size={15} />{event.time}</span><span><MapPin size={15} />{event.location}</span></div></div>
                <CalendarDays className="event-watermark" size={70} strokeWidth={1} />
              </article>
            ))}
          </div>
          <p className="center-note">{copy.events.note}</p>
        </div>
      </section>
    </>
  )
}
