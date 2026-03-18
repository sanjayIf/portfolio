import { useState } from 'react'

export function Contact() {
  const [sent, setSent] = useState(false)

  function handleSubmit(e) {
    e.preventDefault()
    const form = e.target
    const name = form.name.value
    const email = form.email.value
    const message = form.message.value

    const mailto = `mailto:sanjaypateliya@example.com?subject=Contact from ${name}&body=${encodeURIComponent(message)}%0A%0AFrom: ${email}`
    window.open(mailto)
    setSent(true)
    setTimeout(() => setSent(false), 3000)
  }

  return (
    <section id="contact" className="section">
      <div className="section-inner contact-inner">
        <div className="section-label">05 — CONTACT</div>
        <h2 className="section-title">Let's Work Together</h2>
        <p className="section-body contact-intro">
          Got a project that needs a solid backend? I'm always open to
          discussing new work, interesting ideas, or collaboration.
        </p>

        <div className="contact-grid">
          <div className="contact-form-wrap">
            {sent ? (
              <div className="contact-success">
                <p>Opening your mail client...</p>
              </div>
            ) : (
              <form className="contact-form" onSubmit={handleSubmit}>
                <div className="form-group">
                  <label htmlFor="name">Name</label>
                  <input id="name" name="name" placeholder="Your name" required />
                </div>
                <div className="form-group">
                  <label htmlFor="email">Email</label>
                  <input id="email" name="email" type="email" placeholder="you@email.com" required />
                </div>
                <div className="form-group">
                  <label htmlFor="message">Message</label>
                  <textarea id="message" name="message" placeholder="Tell me about your project" rows={5} required />
                </div>
                <button type="submit" className="btn-primary">Send Message</button>
              </form>
            )}
          </div>

          <div className="contact-links">
            <a href="https://github.com" target="_blank" rel="noopener noreferrer" className="contact-link">
              <span className="contact-link-label">GitHub</span>
              <span className="contact-link-arrow">&rarr;</span>
            </a>
            <a href="https://linkedin.com" target="_blank" rel="noopener noreferrer" className="contact-link">
              <span className="contact-link-label">LinkedIn</span>
              <span className="contact-link-arrow">&rarr;</span>
            </a>
            <a href="mailto:sanjaypateliya@example.com" className="contact-link">
              <span className="contact-link-label">Email</span>
              <span className="contact-link-arrow">&rarr;</span>
            </a>
          </div>
        </div>

        <footer className="footer">
          <p>&copy; 2024 Sanjay Pateliya. Built with React & Three.js</p>
        </footer>
      </div>
    </section>
  )
}
