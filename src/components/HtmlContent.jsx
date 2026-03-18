import { HeroSection } from './sections/Hero'
import { AboutSection } from './sections/About'
import { SkillsSection } from './sections/Skills'
import { ProjectsSection } from './sections/Projects'
import { TimelineSection } from './sections/Timeline'
import { ContactSection } from './sections/Contact'

export function HtmlContent() {
  return (
    <div className="html-layer">
      <HeroSection />
      <AboutSection />
      <SkillsSection />
      <ProjectsSection />
      <TimelineSection />
      <ContactSection />
    </div>
  )
}
