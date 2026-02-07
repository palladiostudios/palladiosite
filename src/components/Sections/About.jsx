const whyChooseUs = [
  {
    title: 'Design Excellence',
    description: 'Every project is driven by thoughtful design, from concept to completion.',
    icon: (
      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        <path d="M12 2L2 7l10 5 10-5-10-5z" />
        <path d="M2 17l10 5 10-5" />
      </svg>
    ),
  },
  {
    title: 'Proven Experience',
    description: 'Decades of combined expertise across residential, commercial, and cultural work.',
    icon: (
      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        <path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z" />
        <polyline points="9 22 9 12 15 12 15 22" />
      </svg>
    ),
  },
  {
    title: 'Client Partnership',
    description: 'We collaborate closely with you to bring your vision to life, on time and on budget.',
    icon: (
      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2" />
        <circle cx="9" cy="7" r="4" />
        <path d="M23 21v-2a4 4 0 0 0-3-3.87" />
        <path d="M16 3.13a4 4 0 0 1 0 7.75" />
      </svg>
    ),
  },
  {
    title: 'Award-Winning Work',
    description: 'Our projects have been recognized for design quality and innovation.',
    icon: (
      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        <circle cx="12" cy="8" r="6" />
        <path d="M15.477 12.89L17 22l-5-3-5 3 1.523-9.11" />
      </svg>
    ),
  },
]

export default function About() {
  return (
    <section className="about" id="about">
      <div className="about-container">
        <img
          src="https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?w=800&q=80"
          alt="Architecture team"
          className="about-image"
        />
        <div className="about-content">
          <h2>Excellence Through Design</h2>
          <p className="about-text">
            PALLADIO STUDIOS was founded on the principle that exceptional architecture emerges
            from thoughtful design, careful execution, and deep collaboration with clients.
          </p>
          <p className="about-text">
            Our team of architects, designers, and project managers brings decades of combined
            experience to every project. We approach each commission as a unique opportunity to
            create meaningful spaces.
          </p>
          <p className="about-text">
            We believe architecture should enhance both individual lives and communities, creating
            buildings that are beautiful, functional, and sustainable for generations to come.
          </p>
          <div className="about-features">
            {whyChooseUs.map((item) => (
              <div key={item.title} className="about-feature-card">
                <div className="about-feature-icon">{item.icon}</div>
                <h3 className="about-feature-title">{item.title}</h3>
                <p className="about-feature-description">{item.description}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
