export default function CTASection() {
  const handleClick = (e) => {
    e.preventDefault()
    const header = document.querySelector('header')
    const headerHeight = header ? header.offsetHeight : 78
    const target = document.querySelector('#contact')
    if (target) {
      const targetPosition = target.offsetTop - headerHeight
      window.scrollTo({ top: targetPosition, behavior: 'smooth' })
    }
  }

  return (
    <section className="cta-section" id="consultation">
      <div className="cta-content">
        <h2>Let&apos;s Create Something Exceptional</h2>
        <p>
          Whether you&apos;re planning a new build, renovation, or seeking design consultation, we&apos;d
          love to discuss how we can help bring your architectural vision to life.
        </p>
        <a href="#contact" className="btn-primary" onClick={handleClick}>
          Schedule Consultation
        </a>
      </div>
    </section>
  )
}
