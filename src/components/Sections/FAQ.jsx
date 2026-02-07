import { useState } from 'react'

const faqItems = [
  {
    question: 'How long does a typical project take?',
    answer:
      'Timeline varies by scope. A consultation may take a few weeks; full design and construction administration can run from several months to a few years. We provide a detailed schedule during the initial phase.',
  },
  {
    question: 'Do you work on residential and commercial projects?',
    answer:
      'Yes. We work across residential, commercial, cultural, and institutional sectors. Our team tailors the process to each project type and client needs.',
  },
  {
    question: 'What does the initial consultation involve?',
    answer:
      'We discuss your site, program, budget, and vision. From there we outline scope, fees, and next steps. There’s no obligation to proceed after the consultation.',
  },
  {
    question: 'How are your fees structured?',
    answer:
      'Fees depend on project type and scope—often a percentage of construction cost or a fixed fee. We provide a clear fee proposal after understanding your project.',
  },
]

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState(null)

  return (
    <section className="faq" id="faq">
      <div className="faq-container">
        <div className="section-header">
          <div className="section-label">Support</div>
          <h2 className="section-title">Frequently Asked Questions</h2>
          <p className="section-description">
            Common questions about working with us. Can&apos;t find your answer? Get in touch via the contact form.
          </p>
        </div>
        <div className="faq-list">
          {faqItems.map((item, index) => (
            <div
              key={index}
              className={`faq-item ${openIndex === index ? 'open' : ''}`}
            >
              <button
                type="button"
                className="faq-question"
                onClick={() => setOpenIndex(openIndex === index ? null : index)}
                aria-expanded={openIndex === index}
              >
                <span>{item.question}</span>
                <span className="faq-icon">+</span>
              </button>
              <div className="faq-answer">
                <p>{item.answer}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
