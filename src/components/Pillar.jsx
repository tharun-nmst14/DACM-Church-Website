export default function Pillar({ icon, title, text, light = false }) {
  return (
    <div className={`pillar ${light ? 'pillar-light' : ''}`}>
      <span className="pillar-icon">{icon}</span>
      <div><h3>{title}</h3><p>{text}</p></div>
    </div>
  )
}
