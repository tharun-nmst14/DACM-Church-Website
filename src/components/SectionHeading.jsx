export default function SectionHeading({ eyebrow, title, light = false }) {
  return (
    <div className={`section-heading ${light ? 'heading-light' : ''}`}>
      <span className="eyebrow"><i />{eyebrow}</span>
      <h2>{title}</h2>
    </div>
  )
}
