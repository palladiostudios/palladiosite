import { useState } from 'react'
import Header from '../components/Layout/Header'
import Footer from '../components/Layout/Footer'
import Modal from '../components/Modal'
import Hero from '../components/Sections/Hero'
import Services from '../components/Sections/Services'
import Projects from '../components/Sections/Projects'
import About from '../components/Sections/About'
import StatsBar from '../components/Sections/StatsBar'
import CTASection from '../components/Sections/CTASection'
import Contact from '../components/Sections/Contact'
import FAQ from '../components/Sections/FAQ'

export default function HomePage() {
  const [learnMoreModalOpen, setLearnMoreModalOpen] = useState(false)
  const [learnMoreType, setLearnMoreType] = useState('service') // 'service' | 'project'
  const [successModalOpen, setSuccessModalOpen] = useState(false)
  const [placeholderModalOpen, setPlaceholderModalOpen] = useState(false)
  const [placeholderLabel, setPlaceholderLabel] = useState('')

  const openLearnMore = (type) => {
    setLearnMoreType(type)
    setLearnMoreModalOpen(true)
  }

  const openPlaceholder = (label) => {
    setPlaceholderLabel(label)
    setPlaceholderModalOpen(true)
  }

  return (
    <>
      <Header />
      <main>
        <Hero />
        <Services onOpenLearnMore={() => openLearnMore('service')} />
        <Projects onOpenLearnMore={() => openLearnMore('project')} />
        <About />
        <StatsBar />
        <CTASection />
        <Contact onFormSuccess={() => setSuccessModalOpen(true)} />
        <FAQ />
      </main>
      <Footer onPlaceholderLink={openPlaceholder} />
      <Modal
        isOpen={learnMoreModalOpen}
        onClose={() => setLearnMoreModalOpen(false)}
        title="Learn more"
      >
        <p className="modal-message">
          {learnMoreType === 'project'
            ? 'On your real site this will link to a dedicated project page.'
            : 'On your real site this will link to a dedicated service page.'}
        </p>
      </Modal>
      <Modal
        isOpen={successModalOpen}
        onClose={() => setSuccessModalOpen(false)}
        className="modal-success"
      >
        <div className="success-modal-content">
          <div className="success-icon">✓</div>
          <h2 className="success-title">Message sent</h2>
          <p className="success-text">Thank you for getting in touch. We&apos;ll respond as soon as possible.</p>
        </div>
      </Modal>
      <Modal
        isOpen={placeholderModalOpen}
        onClose={() => setPlaceholderModalOpen(false)}
        title={placeholderLabel}
      >
        <p className="modal-message">
          On your real site this would link to the {placeholderLabel} page.
        </p>
      </Modal>
    </>
  )
}
