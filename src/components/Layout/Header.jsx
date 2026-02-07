import { useState, useEffect, useRef } from 'react'

function scrollToSection(sectionId, headerHeight) {
  const target = document.querySelector(sectionId)
  if (target) {
    const targetPosition = target.offsetTop - headerHeight
    window.scrollTo({ top: targetPosition, behavior: 'smooth' })
  }
}

export default function Header() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const headerRef = useRef(null)

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50)
    }
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  useEffect(() => {
    const handleClickOutside = (e) => {
      if (headerRef.current && !headerRef.current.contains(e.target) && mobileMenuOpen) {
        setMobileMenuOpen(false)
      }
    }
    document.addEventListener('click', handleClickOutside)
    return () => document.removeEventListener('click', handleClickOutside)
  }, [mobileMenuOpen])

  const handleNavClick = (e, sectionId) => {
    e.preventDefault()
    setMobileMenuOpen(false)
    if (!sectionId || sectionId === '#') {
      window.scrollTo({ top: 0, behavior: 'smooth' })
      return
    }
    const header = document.querySelector('header')
    const headerHeight = header ? header.offsetHeight : 78
    scrollToSection(sectionId, headerHeight)
  }

  return (
    <header id="header" ref={headerRef} className={scrolled ? 'scrolled' : ''}>
      <div className="header-container">
        <a href="#" className="logo" onClick={(e) => handleNavClick(e, '#')}>
          PALLADIO STUDIOS
        </a>
        <nav className="nav-menu">
          <a href="#projects" onClick={(e) => handleNavClick(e, '#projects')}>
            Projects
          </a>
          <a href="#services" onClick={(e) => handleNavClick(e, '#services')}>
            Services
          </a>
          <a href="#about" onClick={(e) => handleNavClick(e, '#about')}>
            About
          </a>
          <a href="#contact" onClick={(e) => handleNavClick(e, '#contact')}>
            Contact
          </a>
        </nav>
        <a
          href="#consultation"
          className="cta-header"
          onClick={(e) => handleNavClick(e, '#consultation')}
        >
          Get Consultation
        </a>
        <button
          type="button"
          className="mobile-menu-btn"
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          aria-label="Toggle menu"
        >
          ☰
        </button>
        <div className={`mobile-menu ${mobileMenuOpen ? 'active' : ''}`} id="mobileMenu">
          <a href="#projects" onClick={(e) => handleNavClick(e, '#projects')}>
            Projects
          </a>
          <a href="#services" onClick={(e) => handleNavClick(e, '#services')}>
            Services
          </a>
          <a href="#about" onClick={(e) => handleNavClick(e, '#about')}>
            About
          </a>
          <a href="#contact" onClick={(e) => handleNavClick(e, '#contact')}>
            Contact
          </a>
          <a
            href="#consultation"
            className="mobile-cta"
            onClick={(e) => handleNavClick(e, '#consultation')}
          >
            Get Consultation
          </a>
        </div>
      </div>
    </header>
  )
}
