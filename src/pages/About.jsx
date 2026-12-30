import { BookOpen, HeartHandshake } from 'lucide-react'
import { images } from '../data/siteData.js'
import PageHero from '../components/PageHero.jsx'
import Pillar from '../components/Pillar.jsx'
import SectionHeading from '../components/SectionHeading.jsx'

export default function About({ copy }) {
  return (
    <>
      <PageHero image={images.bible} eyebrow={copy.about.eyebrow} title={copy.about.title} />
      <section className="section section-ivory">
        <div className="container about-grid">
          <div className="about-copy">
            <SectionHeading eyebrow={copy.about.eyebrow} title={copy.about.storyTitle} />
            <p>{copy.about.intro}</p>
            <p>{copy.about.storyText}</p>
            <div className="notice-box"><span className="sample-badge">{copy.common.sample}</span><p>{copy.about.note}</p></div>
          </div>
          <img className="about-image" src={images.bible} alt={copy.common.imageNote} />
        </div>
      </section>
      <section className="section section-navy">
        <div className="container">
          <div className="center-heading"><SectionHeading eyebrow={copy.about.eyebrow} title={copy.about.valuesTitle} light /></div>
          <div className="values-grid">
            <Pillar icon={<HeartHandshake />} title={copy.about.visionTitle} text={copy.about.visionText} light />
            <Pillar icon={<BookOpen />} title={copy.about.missionTitle} text={copy.about.missionText} light />
            <div className="value-list"><h3>{copy.about.valuesTitle}</h3><ul>{copy.about.values.map((value) => <li key={value}>{value}</li>)}</ul></div>
          </div>
        </div>
      </section>
    </>
  )
}
