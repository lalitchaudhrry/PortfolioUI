import Sky from './sections/Sky'
import Header from './sections/Header'
import Hero from './sections/Hero'
import Experience from './sections/Experience'
import Projects from './sections/Projects'
import LoginJourney from './sections/LoginJourney'
import Skills from './sections/Skills'
import Achievements from './sections/Achievements'
import Contact from './sections/Contact'

export default function App() {
  return (
    <>
      <a className="skip" href="#experience">Skip to content</a>
      <Header />
      <main>
        <Hero />
        <Experience />
        <Projects />
        <LoginJourney />
        <Skills />
        <Achievements />
        <Contact />
      </main>
      {/* Last, because the sky changes colour when the sections above arrive. */}
      <Sky />
      <div className="grain" aria-hidden="true" />
    </>
  )
}
