const services = [
  {
    number: '01',
    title: 'Architectural Design',
    description:
      'Custom architectural solutions tailored to your site, program, and vision. We develop designs that are both beautiful and functional, responsive to context and client needs.',
  },
  {
    number: '02',
    title: 'Interior Architecture',
    description:
      'Thoughtful interior spaces that complement architectural design. We create environments that enhance daily life through careful attention to light, materials, and spatial relationships.',
  },
  {
    number: '03',
    title: 'Renovation & Restoration',
    description:
      'Sensitive renovation work that honors historical character while meeting contemporary needs. We preserve architectural heritage while ensuring modern functionality.',
  },
  {
    number: '04',
    title: 'Sustainable Design',
    description:
      'Environmentally responsible design strategies that minimize environmental impact. We integrate passive design principles and high-performance building systems.',
  },
  {
    number: '05',
    title: 'Project Management',
    description:
      'Comprehensive project oversight from concept through completion. We coordinate with consultants, contractors, and stakeholders to ensure seamless execution.',
  },
  {
    number: '06',
    title: 'Consultation Services',
    description:
      'Expert architectural consultation for existing projects or design challenges. We provide strategic guidance to help you make informed decisions.',
  },
]

export default function Services({ onOpenLearnMore }) {
  const handleLearnMore = (e) => {
    e.preventDefault()
    onOpenLearnMore?.()
  }

  return (
    <section className="services" id="services">
      <div className="section-header">
        <div className="section-label">Our Expertise</div>
        <h2 className="section-title">Services</h2>
        <p className="section-description">
          Comprehensive architectural services from initial concept through construction
          administration, ensuring every detail is executed with precision and care.
        </p>
      </div>
      <div className="services-grid">
        {services.map((service) => (
          <div key={service.number} className="service-card">
            <div className="service-number">{service.number}</div>
            <h3 className="service-title">{service.title}</h3>
            <p className="service-description">{service.description}</p>
            <a href="#services" className="service-link" onClick={handleLearnMore}>
              Learn More →
            </a>
          </div>
        ))}
      </div>
    </section>
  )
}
