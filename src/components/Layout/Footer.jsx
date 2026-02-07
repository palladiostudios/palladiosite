export default function Footer({ onPlaceholderLink }) {
  const handlePlaceholder = (e, label) => {
    e.preventDefault()
    onPlaceholderLink?.(label)
  }

  return (
    <footer>
      <div className="footer-container">
        <div className="footer-section">
          <h4>PALLADIO STUDIOS</h4>
          <p>
            Creating architectural excellence through thoughtful design, sustainable practices, and
            collaborative partnerships.
          </p>
        </div>
        <div className="footer-section">
          <h4>Services</h4>
          <ul className="footer-links">
            <li>
              <a href="#services">Architectural Design</a>
            </li>
            <li>
              <a href="#services">Interior Architecture</a>
            </li>
            <li>
              <a href="#services">Renovation</a>
            </li>
            <li>
              <a href="#services">Sustainable Design</a>
            </li>
          </ul>
        </div>
        <div className="footer-section">
          <h4>Company</h4>
          <ul className="footer-links">
            <li>
              <a href="#about">About Us</a>
            </li>
            <li>
              <a href="#about">Our Team</a>
            </li>
            <li>
              <a href="#faq" onClick={(e) => handlePlaceholder(e, 'Careers')}>Careers</a>
            </li>
            <li>
              <a href="#faq" onClick={(e) => handlePlaceholder(e, 'Press')}>Press</a>
            </li>
          </ul>
        </div>
        <div className="footer-section">
          <h4>Contact</h4>
          <p>
            750 Architecture Boulevard
            <br />
            Design District, Suite 400
            <br />
            Metropolitan City, MC 10001
            <br />
            <br />
            Phone: (555) 234-5678
            <br />
            Email: info@palladiostudios.com
          </p>
        </div>
      </div>
      <div className="footer-bottom">
        <p>
          &copy; 2025 PALLADIO STUDIOS. All Rights Reserved.{' '}
          <a href="#faq" onClick={(e) => handlePlaceholder(e, 'Privacy Policy')}>Privacy Policy</a>
          {' | '}
          <a href="#faq" onClick={(e) => handlePlaceholder(e, 'Terms of Service')}>Terms of Service</a>
        </p>
      </div>
    </footer>
  )
}
