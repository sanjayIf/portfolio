export function ContactSection() {
  function send(e) {
    e.preventDefault()
    const f = new FormData(e.target)
    const sub = encodeURIComponent(f.get('subject') || 'Project Inquiry')
    const body = encodeURIComponent(`Hi Sanjay,\n\n${f.get('message')}\n\n— ${f.get('name')}\n${f.get('email')}`)
    window.location.href = `mailto:sanjaypateliya@example.com?subject=${sub}&body=${body}`
  }

  return (
    <section id="contact" className="section">
      <div className="container">
        <div className="section-label">
          <span className="label-num">05</span>
          <span className="label-text">Contact</span>
        </div>

        <div className="contact-split">
          <div className="contact-left">
            <h2 className="section-heading">
              Let's build<br />something.
            </h2>
            <p className="body" style={{ maxWidth: '340px', marginBottom: '36px' }}>
              Got a project that needs a solid backend? A VR app that needs infrastructure?
              I'm open to freelance, contract, and full-time opportunities.
            </p>

            <div className="contact-details">
              <div className="contact-detail">
                <span className="cd-label">Based in</span>
                <span className="cd-val">India — Remote Friendly</span>
              </div>
              <div className="contact-detail">
                <span className="cd-label">Available for</span>
                <span className="cd-val">Freelance · Contract · Full-time</span>
              </div>
              <div className="contact-detail">
                <span className="cd-label">Core stack</span>
                <span className="cd-val">Laravel · Python · Node.js</span>
              </div>
            </div>

            <div className="social-links">
              <a href="https://github.com/sanjay-pateliya" target="_blank" rel="noopener noreferrer" className="social-link">
                GitHub ↗
              </a>
              <a href="https://linkedin.com/in/sanjay-pateliya" target="_blank" rel="noopener noreferrer" className="social-link">
                LinkedIn ↗
              </a>
              <a href="mailto:sanjaypateliya@example.com" className="social-link">
                Email ↗
              </a>
            </div>
          </div>

          <form className="contact-form" onSubmit={send}>
            <div className="field-row">
              <div className="field">
                <label className="field-label">Name</label>
                <input className="field-input" name="name" placeholder="Your name" required />
              </div>
              <div className="field">
                <label className="field-label">Email</label>
                <input className="field-input" name="email" type="email" placeholder="you@company.com" required />
              </div>
            </div>
            <div className="field">
              <label className="field-label">Subject</label>
              <input className="field-input" name="subject" placeholder="e.g. Backend for Unity app" />
            </div>
            <div className="field">
              <label className="field-label">Message</label>
              <textarea
                className="field-input field-textarea"
                name="message"
                placeholder="Tell me what you're building..."
                rows={5}
                required
              />
            </div>
            <button type="submit" className="cta-primary">Send Message</button>
          </form>
        </div>

        <footer className="footer">
          <span>© {new Date().getFullYear()} Sanjaykumar P. Pateliya</span>
          <span>Built with React & Three.js</span>
        </footer>
      </div>
    </section>
  )
}
