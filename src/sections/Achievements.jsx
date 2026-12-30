import { useRef } from 'react'
import { achievements } from '../content'
import { gsap, MOTION, useGSAP } from '../lib/gsap'

export default function Achievements() {
  const root = useRef(null)

  useGSAP(() => {
    gsap.matchMedia().add(MOTION, () => {
      // Tickets are dealt onto the page as you reach them.
      gsap.utils.toArray('.ticket').forEach((ticket, i) => {
        gsap.from(ticket, {
          y: 160,
          rotate: i % 2 ? 16 : -14,
          ease: 'none',
          scrollTrigger: { trigger: ticket, start: 'top 105%', end: 'top 65%', scrub: 0.6 },
        })
      })
    })
  }, { scope: root })

  return (
    <section className="achievements" id="achievements" ref={root}>
      <h2>Outside work</h2>
      <ul>
        {achievements.map(({ title, text, link, link2 }) => (
          <li className="ticket" key={title}>
            <h3>{title}</h3>
            <p>{text}</p>
            {[link, link2].filter(Boolean).map((item) => (
              <a key={item.href} href={item.href} target="_blank" rel="noreferrer">{item.label}</a>
            ))}
          </li>
        ))}
      </ul>
    </section>
  )
}
