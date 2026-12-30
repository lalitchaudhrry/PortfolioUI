import { person } from '../content'

export default function Header() {
  return (
    <header className="header">
      <a className="header-name" href="#top">Lalit Chaudhary</a>
      <nav aria-label="Sections">
        <a href="#experience">Experience</a>
        <a href="#projects">Projects</a>
        <a href="#skills">Skills</a>
        <a href="#contact">Contact</a>
      </nav>
      <a className="button button-small" href={person.resume} download>Resume</a>
    </header>
  )
}
