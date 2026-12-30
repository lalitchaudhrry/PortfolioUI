import { useRef } from 'react'
import { achievements } from '../content'
import { gsap, MOTION, useGSAP } from '../lib/gsap'

export default function Achievements() {
  const root = useRef(null)

  useGSAP(() => {
    gsap.matchMedia().add(MOTION, () => {
      // Each ticket flies out of the open trunk as you reach it.
      const trunk = root.current.querySelector('.luggage img')
      gsap.utils.toArray('.ticket').forEach((ticket, i) => {
        gsap.from(ticket, {
          x: () => trunk.getBoundingClientRect().left + trunk.offsetWidth * 0.5 - ticket.getBoundingClientRect().left - ticket.offsetWidth / 2,
          y: 90,
          scale: 0.12,
          rotate: i % 2 ? 50 : -60,
          ease: 'power2.out',
          scrollTrigger: { trigger: ticket, start: 'top 98%', end: 'top 62%', scrub: 0.6, invalidateOnRefresh: true },
        })
      })
    })
  }, { scope: root })

  return (
    <section className="achievements" id="achievements" ref={root}>
      <div className="luggage">
        <h2>Outside work</h2>
        <img src="/art/trunk.webp" alt="" width="900" height="810" loading="lazy" />
      </div>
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
