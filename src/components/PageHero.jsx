export default function PageHero({ image, eyebrow, title }) {
  return (
    <section className="page-hero" style={{ '--hero-image': `url("${image}")` }}>
      <div className="page-hero-overlay" />
      <div className="container page-hero-content">
        <span className="eyebrow eyebrow-light"><i />{eyebrow}</span>
        <h1>{title}</h1>
        <span className="page-hero-line" />
      </div>
    </section>
  )
}
