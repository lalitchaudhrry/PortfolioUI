import { useRef, useState } from 'react'
import { person } from '../content'
import { gsap, MOTION, useGSAP } from '../lib/gsap'

const orbit = [...'Java  Spring Boot  React  SQL  ']

export default function Contact() {
  const root = useRef(null)
  const [copied, setCopied] = useState(false)

  useGSAP(() => {
    gsap.matchMedia().add(MOTION, () => {
      gsap.fromTo('.orbit', { rotateY: 0 }, {
        rotateY: -300,
        ease: 'none',
        scrollTrigger: { trigger: root.current, start: 'top bottom', end: 'bottom bottom', scrub: 0.8 },
      })
      gsap.from('.contact-sun', {
        yPercent: 22,
        ease: 'none',
        scrollTrigger: { trigger: root.current, start: 'top bottom', end: 'bottom bottom', scrub: 0.5 },
      })
    })
  }, { scope: root })

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(person.email)
      setCopied(true)
      setTimeout(() => setCopied(false), 2000)
    } catch {
      window.location.href = `mailto:${person.email}`
    }
  }

  return (
    <section className="contact" id="contact" ref={root}>
      <div className="orbit-view" aria-hidden="true">
        <Orbit side="back" />
        <img src="/art/coach.webp" alt="" width="1600" height="900" loading="lazy" />
        <Orbit side="front" />
      </div>
      <img className="contact-sun" src="/art/sun.webp" alt="" width="1200" height="1200" loading="lazy" />
      <img className="contact-cloud" src="/art/bank-b-day.webp" alt="" width="1200" height="400" loading="lazy" />
      <div className="contact-text">
        <h2>Write to me</h2>
        <a className="email" href={`mailto:${person.email}`}>{person.email}</a>
        <div className="buttons">
          <button className="button" type="button" onClick={copyEmail}>
            <span aria-live="polite">{copied ? 'Email copied' : 'Copy email'}</span>
          </button>
          <a className="button button-line" href={person.resume} download>Download resume</a>
          {person.links.map((link) => (
            <a className="button button-line" key={link.label} href={link.href} target="_blank" rel="noreferrer">{link.label}</a>
          ))}
        </div>
      </div>
    </section>
  )
}

// The ring of words is drawn twice, behind and in front of the coach. Letters
// facing away are hidden in the front copy, and the other way round.
function Orbit({ side }) {
  return (
    <div className={`orbit-holder orbit-${side}`}>
      <div className="orbit">
        {orbit.map((letter, i) => (
          <span key={i} style={{ '--turn': `${(i / orbit.length) * 360}deg` }}>{letter}</span>
        ))}
      </div>
    </div>
  )
}
