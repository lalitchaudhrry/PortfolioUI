import { useRef } from 'react'
import { skills, wall } from '../content'
import { gsap, MOTION, useGSAP } from '../lib/gsap'

export default function Skills() {
  const root = useRef(null)

  useGSAP(() => {
    gsap.matchMedia().add(MOTION, () => {
      // Rows slide in from both sides until the lit words line up.
      gsap.utils.toArray('.wall-row').forEach((row, i) => {
        gsap.from(row, {
          x: () => (i % 2 ? 1 : -1) * window.innerWidth * (0.5 + i * 0.08),
          ease: 'power2.out',
          scrollTrigger: { trigger: '.wall', start: 'top bottom', end: 'center center', scrub: 0.5, invalidateOnRefresh: true },
        })
      })
      gsap.from('.lit', {
        color: 'rgba(255, 255, 255, 0.13)',
        stagger: 0.12,
        duration: 0.3,
        scrollTrigger: { trigger: '.wall', start: 'center 62%', toggleActions: 'play none none reverse' },
      })
    })
  }, { scope: root })

  return (
    <section className="skills" id="skills" ref={root}>
      <h2 className="sr-only">Skills</h2>
      <div className="wall" aria-hidden="true">
        {wall.map((row, i) => (
          <div className="wall-row" key={i}>
            {row.map((word, j) => <span className={j === 2 ? 'lit' : ''} key={j}>{word}</span>)}
          </div>
        ))}
      </div>
      <dl className="skill-list">
        {skills.map((group) => (
          <div key={group.name}>
            <dt>{group.name}</dt>
            <dd>{group.items}</dd>
          </div>
        ))}
      </dl>
    </section>
  )
}
