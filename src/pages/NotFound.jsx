import { ArrowLeft } from 'lucide-react'
import { Link } from 'react-router-dom'

export default function NotFound({ copy }) {
  return (
    <section className="not-found container">
      <h1>{copy.common.notFound}</h1>
      <Link to="/" className="button button-navy">{copy.common.backHome}<ArrowLeft size={17} /></Link>
    </section>
  )
}
