export default function Hero() {
  const handleClick = (e, sectionId) => {
    e.preventDefault()
    const header = document.querySelector('header')
    const headerHeight = header ? header.offsetHeight : 78
    const target = document.querySelector(sectionId)
    if (target) {
      const targetPosition = target.offsetTop - headerHeight
      window.scrollTo({ top: targetPosition, behavior: 'smooth' })
    }
  }

  return (
    <section className="hero">
      <div className="hero-inner">
        <div className="hero-content">
          <div className="hero-label">Contemporary Architecture</div>
          <h1 className="hero-title">Designing Spaces That Inspire</h1>
          <p className="hero-description">
            We create architectural solutions that seamlessly blend form and function. Our portfolio
            showcases innovative designs that respond to context, embrace sustainability, and enhance
            the human experience.
          </p>
          <div className="hero-buttons">
            <a href="#consultation" className="btn-primary" onClick={(e) => handleClick(e, '#consultation')}>
              Start Your Project
            </a>
            <a href="#projects" className="btn-secondary" onClick={(e) => handleClick(e, '#projects')}>
              View Portfolio
            </a>
          </div>
        </div>
        <div className="hero-image-wrap" aria-hidden="true">
          <div className="hero-image-shape" />
          <img
            src="https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=800&q=85"
            alt="Modern architecture"
            className="hero-image"
          />
        </div>
      </div>
    </section>
  )
}
