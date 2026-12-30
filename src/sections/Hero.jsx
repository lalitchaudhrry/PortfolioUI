import { useRef } from 'react'
import { person } from '../content'
import useFrames, { frameList } from '../lib/useFrames'
import { gsap, MOTION, useGSAP } from '../lib/gsap'

const letters = (word) => [...word].map((letter, i) => <span className="letter" key={i}>{letter}</span>)

const coachFrames = (small) => (small ? frameList('coach-small', 30, 2) : frameList('coach', 30))
const kites = ['yellow', 'pink', 'orange']

export default function Hero() {
  const root = useRef(null)
  const canvas = useRef(null)
  const drawCoach = useFrames(canvas, coachFrames)

  useGSAP(() => {
    gsap.matchMedia().add(MOTION, () => {
      // Arrival: letters land one by one while the coach glides out of the clouds.
      gsap.timeline({ defaults: { ease: 'power4.out' } })
        .from('.letter', { yPercent: 110, fontStretch: '125%', duration: 1, stagger: 0.045 })
        .from('.hero-coach', { xPercent: 45, yPercent: 8, duration: 2 }, 0.1)
        .from('.hero-cloud', { xPercent: (i) => (i % 2 ? 40 : -40), duration: 2.2 }, 0)
        .from('.kite', { yPercent: 160, opacity: 0, duration: 2, stagger: 0.18 }, 0.5)
        .from('.hero-copy > *', { opacity: 0, y: 20, duration: 0.8, stagger: 0.1 }, 0.7)

      // Scroll: the camera swings around the coach, then the clouds close over it.
      const camera = { at: 0 }
      gsap.timeline({
        defaults: { ease: 'none' },
        scrollTrigger: { trigger: root.current, start: 'top top', end: 'bottom bottom', scrub: 0.4 },
      })
        .to(camera, { at: 1, duration: 0.8, onUpdate: () => drawCoach(camera.at) }, 0)
        .to('.hero-name', { yPercent: -34, duration: 1 }, 0)
        .to('.hero-copy', { autoAlpha: 0, duration: 0.25 }, 0.1)
        .to('.cloud-back', { y: '-14vh', duration: 1 }, 0)
        .to('.cloud-front', { y: '-20vh', scale: 1.5, duration: 1, ease: 'power1.in' }, 0)
        .to('.cloud-left', { x: '14vw', y: '-8vh', scale: 1.7, duration: 1, ease: 'power1.in' }, 0)
        .to('.cloud-right', { x: '-12vw', y: '-10vh', scale: 1.8, duration: 1, ease: 'power1.in' }, 0)
        .to('.kite', { y: (i) => `${-28 - i * 16}vh`, rotate: (i) => (i % 2 ? -14 : 12), duration: 1 }, 0)
        .to('.hero-stage', { '--fade': 1, duration: 0.4 }, 0.6)
    })

    // Depth: near things move more than far things when the mouse moves.
    gsap.matchMedia().add(`${MOTION} and (hover: hover)`, () => {
      const stage = root.current.querySelector('.hero-stage')
      const look = { x: 0, y: 0 }
      const apply = () => {
        stage.style.setProperty('--mx', look.x)
        stage.style.setProperty('--my', look.y)
      }
      const move = (event) => gsap.to(look, {
        x: event.clientX / window.innerWidth - 0.5,
        y: event.clientY / window.innerHeight - 0.5,
        duration: 1.2,
        ease: 'power3.out',
        overwrite: true,
        onUpdate: apply,
      })
      stage.addEventListener('pointermove', move)
      return () => stage.removeEventListener('pointermove', move)
    })
  }, { scope: root })

  return (
    <section className="hero" id="top" ref={root}>
      <div className="hero-stage">
        <h1 className="hero-name" aria-label="Lalit Chaudhary">
          <span aria-hidden="true">{letters('Lalit')}</span>
          <span aria-hidden="true">{letters('Chaudhary')}</span>
        </h1>
        <div className="hero-cloud cloud-back"><img src="/art/bank-b-day.webp" alt="" width="1600" height="533" /></div>
        {kites.map((colour) => <Kite colour={colour} key={colour} />)}
        <div className="hero-coach">
          <div className="coach-float">
          <picture>
            <source media="(max-width: 699px)" srcSet="/art/coach-small.webp" />
            <img src="/art/coach.webp" width="1600" height="900" alt="A red railway coach floating among clouds, with a ladder hanging from its door" fetchPriority="high" />
          </picture>
          <canvas ref={canvas} aria-hidden="true" />
          </div>
        </div>
        <div className="hero-copy">
          <p>{person.intro}</p>
          <div className="buttons">
            <a className="button" href="#projects">See projects</a>
            <a className="button button-line" href={person.resume} download>Download resume</a>
          </div>
        </div>
        <div className="hero-cloud cloud-left"><img src="/art/puff-a-day.webp" alt="" width="900" height="700" /></div>
        <div className="hero-cloud cloud-front"><img src="/art/bank-a-day.webp" alt="" width="1600" height="533" /></div>
        <div className="hero-cloud cloud-right"><img src="/art/puff-b-day.webp" alt="" width="900" height="700" /></div>
      </div>
    </section>
  )
}

function Kite({ colour }) {
  return (
    <div className={`kite kite-${colour}`} aria-hidden="true">
      <div className="kite-sway">
        <svg viewBox="0 0 100 400" preserveAspectRatio="none"><path d="M50 0C30 120 85 230 40 400" /></svg>
        <img src={`/art/kite-${colour}.webp`} alt="" />
      </div>
    </div>
  )
}
