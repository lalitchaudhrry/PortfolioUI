import { useRef, useState } from 'react'
import { projects } from '../content'
import { gsap, MOTION, useGSAP } from '../lib/gsap'

const shots = projects.flatMap((project, index) => project.shots.map((shot) => ({ ...shot, index })))
// The set goes round twice, so the ring is closed.
const screens = [...shots, ...shots]
const ANGLE = 360 / screens.length

export default function Projects() {
  const root = useRef(null)
  const [active, setActive] = useState(0)

  useGSAP(() => {
    gsap.matchMedia().add(MOTION, () => {
      gsap.fromTo('.projects-coach', { xPercent: 60 }, {
        xPercent: -30,
        ease: 'none',
        scrollTrigger: { trigger: '.projects-intro', start: 'top bottom', end: 'bottom top', scrub: 0.5 },
      })

      const panels = gsap.utils.toArray('.screen')
      const ring = root.current.querySelector('.ring')
      const turn = { at: 0 }
      const show = () => {
        ring.style.setProperty('--spin', `${turn.at * ANGLE}deg`)
        panels.forEach((panel, i) => {
          const away = Math.min(Math.abs(i - turn.at), screens.length - Math.abs(i - turn.at))
          panel.style.setProperty('--dim', Math.min(away * 0.45, 0.72))
        })
        setActive(shots[Math.round(turn.at)].index)
      }
      show()
      gsap.to(turn, {
        at: shots.length - 1,
        ease: 'none',
        onUpdate: show,
        scrollTrigger: { trigger: '.gallery', start: 'top top', end: 'bottom bottom', scrub: 0.6 },
      })
    })
  }, { scope: root })

  return (
    <section className="projects" id="projects" ref={root}>
      <div className="projects-intro">
        <h2>Projects</h2>
        <img className="projects-coach" src="/art/coach-night.webp" alt="" width="1400" height="788" loading="lazy" />
        <img className="projects-cloud" src="/art/bank-a-night.webp" alt="" width="1600" height="533" loading="lazy" />
      </div>

      <div className="gallery">
        <div className="gallery-stage">
          <div className="ring-view" aria-hidden="true">
            <div className="ring">
              {screens.map((shot, i) => (
                <div className="screen" key={i} style={{ '--turn': `${-i * ANGLE}deg` }}>
                  <img src={shot.src} alt="" width="960" height="600" loading="lazy" />
                </div>
              ))}
            </div>
          </div>
          <div className="captions">
            {projects.map((project, i) => (
              <article className={i === active ? 'caption is-active' : 'caption'} key={project.name}>
                <img className="caption-shot" src={project.shots[0].src} alt={project.shots[0].alt} width="960" height="600" loading="lazy" />
                <div>
                  <h3>{project.name}</h3>
                  <p>{project.summary}</p>
                </div>
                <div>
                  <p>{project.part}</p>
                  <p className="stack">{project.stack}</p>
                  <div className="buttons">
                    <a className="button" href={project.live} target="_blank" rel="noreferrer" aria-label={`Open ${project.name}`}>Open site</a>
                    <a className="button button-line" href={project.code} target="_blank" rel="noreferrer">View code</a>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
