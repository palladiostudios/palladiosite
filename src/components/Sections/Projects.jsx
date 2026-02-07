const projects = [
  {
    image: 'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=1200&q=80',
    alt: 'Modern Residence',
    category: 'Residential · 2024',
    title: 'Modern Hillside Residence',
    description:
      'A contemporary home that responds to its steep site through cascading volumes and expansive terraces. The design maximizes views while creating intimate interior spaces.',
  },
  {
    image: 'https://images.unsplash.com/photo-1600607687644-c7171b42498f?w=1200&q=80',
    alt: 'Cultural Center',
    category: 'Cultural · 2024',
    title: 'Community Cultural Center',
    description:
      'A vibrant community hub that combines performance spaces, galleries, and gathering areas. The design encourages interaction and celebrates local arts and culture.',
  },
  {
    image: 'https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3?w=1200&q=80',
    alt: 'Office Building',
    category: 'Commercial · 2023',
    title: 'Sustainable Office Complex',
    description:
      'A high-performance office building that sets new standards for workplace design. Natural light, biophilic elements, and flexible spaces create an inspiring work environment.',
  },
  {
    image: `${import.meta.env.BASE_URL}images/project-office.jpg`,
    alt: 'Heritage Restoration',
    category: 'Restoration · 2023',
    title: 'Historic Building Restoration',
    description:
      "Careful restoration of a 1920s industrial building, preserving original character while adapting it for modern office use. The project celebrates the building's history.",
  },
]

export default function Projects({ onOpenLearnMore }) {
  const handleViewProject = (e) => {
    e.preventDefault()
    onOpenLearnMore?.()
  }

  return (
    <section className="projects" id="projects">
      <div className="projects-container">
        <div className="section-header">
          <div className="section-label">Selected Work</div>
          <h2 className="section-title">Recent Projects</h2>
          <p className="section-description">
            A selection of our recent architectural work, showcasing our commitment to design
            excellence and thoughtful execution.
          </p>
        </div>
        <div className="projects-grid">
          {projects.map((project) => (
            <div key={project.title} className="project-item">
              <div className="project-image">
                <img src={project.image} alt={project.alt} />
              </div>
              <div className="project-category">{project.category}</div>
              <h3 className="project-title">{project.title}</h3>
              <p className="project-description">{project.description}</p>
              <a href="#projects" className="project-link" onClick={handleViewProject}>
                View Project →
              </a>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
