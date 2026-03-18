import { useState, useCallback } from 'react'
import { Navigation } from './components/Navigation'
import { Loader } from './components/Loader'
import { ProjectModal } from './components/ProjectModal'
import { ScrollAnimations } from './components/ScrollAnimations'
import { HeroSection } from './components/sections/Hero'
import { AboutSection } from './components/sections/About'
import { SkillsSection } from './components/sections/Skills'
import { ProjectsSection } from './components/sections/Projects'
import { TimelineSection } from './components/sections/Timeline'
import { ContactSection } from './components/sections/Contact'

function App() {
  const [showLoader, setShowLoader] = useState(true)
  const handleLoaderDone = useCallback(() => setShowLoader(false), [])

  return (
    <>
      {showLoader && <Loader onDone={handleLoaderDone} />}
      <Navigation />
      <main id="content">
        <HeroSection />
        <AboutSection />
        <SkillsSection />
        <ProjectsSection />
        <TimelineSection />
        <ContactSection />
      </main>
      <ProjectModal />
      <ScrollAnimations />
    </>
  )
}

export default App
