import { useState, useCallback } from 'react'
import { MotionConfig } from 'framer-motion'
import { Navigation } from './components/Navigation'
import { Loader } from './components/Loader'
import { CustomCursor } from './components/CustomCursor'
import { HeroSection } from './components/sections/Hero'
import { AboutSection } from './components/sections/About'
import { SkillsSection } from './components/sections/Skills'
import { ProjectsSection } from './components/sections/Projects'
import { TimelineSection } from './components/sections/Timeline'
import { Footer } from './components/Footer'

function App() {
  const [showLoader, setShowLoader] = useState(true)
  const done = useCallback(() => setShowLoader(false), [])

  return (
    <MotionConfig reducedMotion="user">
      <a href="#content" className="skip-link">Skip to content</a>
      {showLoader && <Loader onDone={done} />}
      <CustomCursor />
      <Navigation />
      <main id="content">
        <HeroSection />
        <AboutSection />
        <SkillsSection />
        <ProjectsSection />
        <TimelineSection />
        <Footer />
      </main>
    </MotionConfig>
  )
}

export default App
