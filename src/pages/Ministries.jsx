import { ArrowUpRight } from 'lucide-react'
import { images } from '../data/siteData.js'
import PageHero from '../components/PageHero.jsx'

export default function Ministries({ copy }) {
  return (
    <>
      <PageHero image={images.worship} eyebrow={copy.ministries.eyebrow} title={copy.ministries.title} />
      <section className="section section-ivory">
        <div className="container">
          <div className="section-intro"><p>{copy.ministries.intro}</p><span className="sample-badge">{copy.common.sampleContent}</span></div>
          <div className="ministry-grid">
            {copy.ministries.cards.map((ministry) => (
              <article className="ministry-card" key={ministry.title}>
                <div className="ministry-image"><img src={images[ministry.image]} alt={copy.common.imageNote} /><span>{ministry.category}</span></div>
                <div className="ministry-content"><h2>{ministry.title}</h2><p>{ministry.text}</p><span className="text-link muted-link">{copy.common.sampleContent}<ArrowUpRight size={16} /></span></div>
              </article>
            ))}
          </div>
          <p className="center-note">{copy.ministries.note}</p>
        </div>
      </section>
      <section className="image-quote" style={{ '--hero-image': `url("${images.community}")` }}>
        <div className="image-quote-overlay" />
        <div className="container image-quote-content"><span className="eyebrow eyebrow-light">{copy.home.gatheringEyebrow}</span><h2>{copy.home.verse}</h2><span>{copy.home.verseRef}</span></div>
      </section>
    </>
  )
}
