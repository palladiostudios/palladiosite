import { useState } from 'react'

export default function Contact({ onFormSuccess }) {
  const [formData, setFormData] = useState({ name: '', email: '', phone: '', message: '' })

  const handleChange = (e) => {
    setFormData((prev) => ({ ...prev, [e.target.name]: e.target.value }))
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    onFormSuccess?.()
    setFormData({ name: '', email: '', phone: '', message: '' })
  }

  return (
    <section className="contact" id="contact">
      <div className="contact-container">
        <div className="section-header">
          <div className="section-label">Get in Touch</div>
          <h2 className="section-title">Contact Us</h2>
          <p className="section-description">
            Have a project in mind? We&apos;d love to hear from you. Send us a message and we&apos;ll respond as soon as possible.
          </p>
        </div>
        <form className="contact-form" onSubmit={handleSubmit}>
          <div className="form-row">
            <label htmlFor="contact-name">
              <span className="label-text">Name</span>
              <input
                id="contact-name"
                type="text"
                name="name"
                value={formData.name}
                onChange={handleChange}
                placeholder="Your name"
                required
              />
            </label>
            <label htmlFor="contact-email">
              <span className="label-text">Email</span>
              <input
                id="contact-email"
                type="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                placeholder="you@example.com"
                required
              />
            </label>
          </div>
          <label htmlFor="contact-phone">
            <span className="label-text">Phone</span>
            <input
              id="contact-phone"
              type="tel"
              name="phone"
              value={formData.phone}
              onChange={handleChange}
              placeholder="(555) 000-0000"
            />
          </label>
          <label htmlFor="contact-message">
            <span className="label-text">Message</span>
            <textarea
              id="contact-message"
              name="message"
              value={formData.message}
              onChange={handleChange}
              placeholder="Tell us about your project..."
              rows={5}
              required
            />
          </label>
          <button type="submit" className="btn-primary contact-submit">
            Send Message
          </button>
        </form>
      </div>
    </section>
  )
}
