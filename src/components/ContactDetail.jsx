export default function ContactDetail({ label, value, icon }) {
  return (
    <div className="contact-detail">
      <span className="contact-icon">{icon}</span>
      <div><span className="detail-label">{label}</span><p>{value}</p></div>
    </div>
  )
}
