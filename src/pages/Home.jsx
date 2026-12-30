import { ArrowDown, ArrowRight, BookOpen, HeartHandshake } from 'lucide-react'
import { Link } from 'react-router-dom'
import { images } from '../data/siteData.js'
import Pillar from '../components/Pillar.jsx'
import SectionHeading from '../components/SectionHeading.jsx'

export default function Home({ copy }) {
  return (
    <>
      <section className="hero" style={{ '--hero-image': `url("${images.hero}")` }}>
        <div className="hero-overlay" />
        <div className="container hero-content">
          <span className="eyebrow eyebrow-light"><i />{copy.home.eyebrow}</span>
          <h1>{copy.home.title}</h1>
          <p>{copy.home.subtitle}</p>
          <div className="hero-actions">
            <Link to="/about" className="button button-red">{copy.home.primary}<ArrowRight size={17} /></Link>
            <Link to="/events" className="button button-outline">{copy.home.secondary}</Link>
          </div>
          <div className="hero-verse"><span>{copy.home.quote}</span><small>{copy.home.quoteRef}</small></div>
        </div>
        <a className="scroll-cue" href="#welcome" aria-label={copy.home.scroll}><ArrowDown size={18} /></a>
      </section>
      <section className="section section-ivory" id="welcome">
        <div className="container welcome-grid">
          <div className="welcome-image-wrap">
            <img src={images.worship} alt={copy.common.imageNote} className="welcome-image" />
            <div className="image-caption"><span className="caption-cross">✝</span><span>{copy.common.sampleContent}<small>{copy.brand.location}</small></span></div>
          </div>
          <div className="welcome-copy">
            <SectionHeading eyebrow={copy.home.welcomeEyebrow} title={copy.home.welcomeTitle} />
            <p>{copy.home.welcomeText}</p>
            <Link to="/about" className="text-link">{copy.common.readMore}<ArrowRight size={17} /></Link>
            <div className="pillars">
              <Pillar icon={<HeartHandshake />} title={copy.home.visionTitle} text={copy.home.visionText} />
              <Pillar icon={<BookOpen />} title={copy.home.missionTitle} text={copy.home.missionText} />
            </div>
          </div>
        </div>
      </section>
      <section className="callout-band">
        <div className="container callout-content">
          <span className="eyebrow eyebrow-light">{copy.home.gatheringEyebrow}</span>
          <h2>{copy.home.gatheringTitle}</h2>
          <p>{copy.home.gatheringText}</p>
          <Link to="/events" className="button button-outline">{copy.home.gatheringButton}<ArrowRight size={17} /></Link>
        </div>
      </section>
      <section className="section section-ivory section-verse">
        <div className="container verse-card">
          <span className="verse-mark">“</span>
          <blockquote>{copy.home.verse}</blockquote>
          <span className="verse-reference">{copy.home.verseRef}</span>
        </div>
      </section>
    </>
  )
}
