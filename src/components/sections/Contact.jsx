import { useEffect } from 'react'
import { setupGlitchEffect } from '../../animations/surprises'

export function ContactSection() {
  useEffect(() => {
    const links = document.querySelectorAll('.contact-link')
    if (links.length > 0) {
      setupGlitchEffect(links[0])
    }
  }, [])

  return (
    <section className="contact">
      <div className="container">
        <h1 className="contact-heading">Let's talk.</h1>
        <p className="contact-note">
          Got an interesting problem? Want to explore something new? Or just want to chat about backend architecture, VR, or learning? I'm always up for that.
        </p>
        <a href="mailto:sanjay@example.com" className="contact-email">
          sanjay@example.com
        </a>

        <div className="contact-links">
          <a href="https://github.com" target="_blank" rel="noopener noreferrer" className="contact-link">
            GitHub
          </a>
          <a href="https://linkedin.com" target="_blank" rel="noopener noreferrer" className="contact-link">
            LinkedIn
          </a>
          <a href="https://twitter.com" target="_blank" rel="noopener noreferrer" className="contact-link">
            Twitter
          </a>
        </div>

        <footer className="footer">
          <span>© 2026 Sanjay. Built human, not by algorithms.</span>
        </footer>
      </div>
    </section>
  )
}
