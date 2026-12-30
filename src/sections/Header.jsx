import { useEffect, useState } from 'react'
import { person } from '../content'

export default function Header() {
  // Past the first screen the bar hides on the way down and comes back on the way up.
  const [bar, setBar] = useState('')

  useEffect(() => {
    let last = window.scrollY
    const onScroll = () => {
      const now = window.scrollY
      if (now < window.innerHeight) setBar('')
      else if (Math.abs(now - last) > 6) setBar(now < last ? 'is-floating is-shown' : 'is-floating')
      last = now
    }
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <header className={`header ${bar}`}>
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
