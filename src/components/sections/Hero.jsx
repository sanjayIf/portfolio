import { useState, useEffect } from 'react'

export function HeroSection() {
  const [showContent, setShowContent] = useState(false)

  useEffect(() => {
    setShowContent(true)
  }, [])

  return (
    <section className="hero">
      <div className="hero-text">
        <div className={`hero-role ${showContent ? 'animated' : ''}`}>
          Backend engineer, VR experimenter, always learning
        </div>
        <h1 className={`hero-name ${showContent ? 'animated' : ''}`}>
          I build backends and experiment with VR.
        </h1>
        <p style={{
          fontSize: '12px',
          color: 'var(--text-2)',
          lineHeight: '1.7',
          margin: '16px 0 0',
          maxWidth: '400px',
          marginLeft: 'auto',
          marginRight: 'auto'
        }}>
          Some work. Some taught me expensive lessons. I'm still learning how to build at scale.
        </p>
        <button
          className="hero-cta"
          onClick={() => document.getElementById('projects').scrollIntoView({ behavior: 'smooth' })}
        >
          See my work →
        </button>
      </div>
    </section>
  )
}
