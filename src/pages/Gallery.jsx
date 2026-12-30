import { useEffect, useState } from 'react'
import { ArrowLeft, ArrowRight, ArrowUpRight, X } from 'lucide-react'
import { images } from '../data/siteData.js'
import PageHero from '../components/PageHero.jsx'

export default function Gallery({ copy }) {
  const [activeIndex, setActiveIndex] = useState(null)

  useEffect(() => {
    if (activeIndex === null) return undefined
    const onKeyDown = (event) => {
      if (event.key === 'Escape') setActiveIndex(null)
      if (event.key === 'ArrowRight') setActiveIndex((current) => (current + 1) % images.gallery.length)
      if (event.key === 'ArrowLeft') setActiveIndex((current) => (current - 1 + images.gallery.length) % images.gallery.length)
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [activeIndex])

  return (
    <>
      <PageHero image={images.community} eyebrow={copy.gallery.eyebrow} title={copy.gallery.title} />
      <section className="section section-ivory">
        <div className="container">
          <div className="section-intro"><p>{copy.gallery.intro}</p><span className="sample-badge">{copy.common.sampleContent}</span></div>
          <div className="gallery-grid">
            {images.gallery.map((image, index) => (
              <button type="button" className="gallery-item" key={image} onClick={() => setActiveIndex(index)} aria-label={`${copy.gallery.openImage} ${index + 1}`}>
                <img src={image} alt={copy.common.imageNote} />
                <span>{String(index + 1).padStart(2, '0')} <ArrowUpRight size={17} /></span>
              </button>
            ))}
          </div>
        </div>
      </section>
      {activeIndex !== null && (
        <div className="lightbox" role="dialog" aria-modal="true" aria-label={copy.gallery.openImage} onClick={() => setActiveIndex(null)}>
          <button className="lightbox-close" type="button" aria-label={copy.gallery.close} onClick={() => setActiveIndex(null)}><X /></button>
          <button className="lightbox-arrow lightbox-prev" type="button" aria-label={copy.gallery.previous} onClick={(event) => { event.stopPropagation(); setActiveIndex((activeIndex - 1 + images.gallery.length) % images.gallery.length) }}><ArrowLeft /></button>
          <img src={images.gallery[activeIndex]} alt={copy.common.imageNote} onClick={(event) => event.stopPropagation()} />
          <button className="lightbox-arrow lightbox-next" type="button" aria-label={copy.gallery.next} onClick={(event) => { event.stopPropagation(); setActiveIndex((activeIndex + 1) % images.gallery.length) }}><ArrowRight /></button>
        </div>
      )}
    </>
  )
}
