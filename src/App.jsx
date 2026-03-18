import { useState, useEffect } from 'react'
import { Background } from './components/Background'
import { Navigation } from './components/Navigation'
import { Loader } from './components/Loader'
import { Hero } from './components/sections/Hero'
import { About } from './components/sections/About'
import { Skills } from './components/sections/Skills'
import { Projects } from './components/sections/Projects'
import { Timeline } from './components/sections/Timeline'
import { Contact } from './components/sections/Contact'

function App() {
  const [loaded, setLoaded] = useState(false)
  const [showLoader, setShowLoader] = useState(true)

  useEffect(() => {
    const timer = setTimeout(() => {
      setLoaded(true)
      setTimeout(() => setShowLoader(false), 800)
    }, 1200)
    return () => clearTimeout(timer)
  }, [])

  return (
    <>
      {showLoader && <Loader ready={loaded} />}
      <Background />
      <Navigation />
      <main className="scroll-container">
        <Hero />
        <About />
        <Skills />
        <Projects />
        <Timeline />
        <Contact />
      </main>
    </>
  )
}

export default App
