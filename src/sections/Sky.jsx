import { useRef } from 'react'
import { gsap, useGSAP } from '../lib/gsap'

// One fixed sky. Each time of day is a layer that fades in when its section arrives.
const CHANGES = [
  ['.sky-noon', '#experience', 1],
  ['.sky-night', '#projects', 1],
  ['.sky-dawn', '#contact', 1],
]

export default function Sky() {
  const root = useRef(null)

  useGSAP(() => {
    CHANGES.forEach(([layer, section, opacity]) => {
      gsap.to(layer, {
        opacity,
        ease: 'none',
        scrollTrigger: { trigger: document.querySelector(section), start: 'top 95%', end: 'top 25%', scrub: true },
      })
    })
  }, { scope: root })

  return (
    <div className="sky" ref={root} aria-hidden="true">
      <div className="sky-noon" />
      <div className="sky-night" />
      <div className="sky-dawn" />
    </div>
  )
}
