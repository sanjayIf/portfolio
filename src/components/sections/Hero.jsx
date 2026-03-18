import { Hero3D } from '../Hero3D'

export function HeroSection() {
  return (
    <section id="hero" className="hero">
      <div className="hero-text">
        <p className="hero-label">Backend Developer</p>

        <h1 className="hero-name">
          Sanjay<br />
          Pateliya
        </h1>

        <p className="hero-sub">
          Backend developer focused on building robust APIs, data pipelines,
          and real-time systems for complex, production-grade applications.
        </p>

        <div className="hero-cta">
          <button
            className="cta-primary"
            onClick={() => document.getElementById('projects')?.scrollIntoView({ behavior: 'smooth' })}
          >
            View Work
          </button>
          <button
            className="cta-secondary"
            onClick={() => document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })}
          >
            Get in Touch
          </button>
        </div>

        <div className="hero-facts">
          <div className="fact">
            <span className="fact-n">19</span>
            <span className="fact-l">Projects</span>
          </div>
          <div className="fact">
            <span className="fact-n">5+</span>
            <span className="fact-l">VR / AR Backends</span>
          </div>
          <div className="fact">
            <span className="fact-n">Laravel</span>
            <span className="fact-l">Primary Framework</span>
          </div>
          <div className="fact">
            <span className="fact-n">AWS</span>
            <span className="fact-l">Cloud Deployed</span>
          </div>
        </div>
      </div>

      <div className="hero-visual">
        <Hero3D />
      </div>

      <a
        className="hero-scroll"
        onClick={() => document.getElementById('about')?.scrollIntoView({ behavior: 'smooth' })}
      >
        <span>scroll</span>
        <div className="scroll-line-anim" />
      </a>
    </section>
  )
}
