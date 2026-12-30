import { images } from '../data/siteData.js'
import PageHero from '../components/PageHero.jsx'

export default function Leadership({ copy }) {
  return (
    <>
      <PageHero image={images.community} eyebrow={copy.leadership.eyebrow} title={copy.leadership.title} />
      <section className="section section-ivory">
        <div className="container">
          <div className="section-intro"><p>{copy.leadership.intro}</p><span className="sample-badge">{copy.common.sampleContent}</span></div>
          <div className="profile-grid">
            {copy.leadership.profiles.map((person) => (
              <article className="profile-card" key={person.name}>
                <div className="profile-photo"><img src={images[person.image]} alt={`${person.name} — ${copy.common.imageNote}`} /><span className="photo-badge">{copy.leadership.label}</span></div>
                <div className="profile-info"><h2>{person.name}</h2><span className="profile-role">{person.role}</span><p>{person.bio}</p></div>
              </article>
            ))}
          </div>
          <p className="center-note">{copy.leadership.note}</p>
        </div>
      </section>
    </>
  )
}
