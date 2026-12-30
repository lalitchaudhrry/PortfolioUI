import { useRef, useState } from 'react'
import { login, loginStops } from '../content'
import { gsap, MOTION, useGSAP } from '../lib/gsap'

export default function LoginJourney() {
  const root = useRef(null)
  const [active, setActive] = useState(0)

  useGSAP(() => {
    gsap.matchMedia().add(MOTION, () => {
      // The coach runs out to the database and back. It rests at each station, so there is time to read.
      const line = root.current.querySelector('.line')
      const ride = { at: login[0].stop }
      const trip = gsap.timeline({
        defaults: { ease: 'power1.inOut' },
        onUpdate: () => {
          line.style.setProperty('--at', ride.at / (loginStops.length - 1))
          setActive(Math.min(login.length - 1, Math.floor(trip.time() + 0.2)))
        },
        scrollTrigger: { trigger: root.current, start: 'top top', end: 'bottom bottom', scrub: 0.5 },
      })
      login.slice(1).forEach((step, i) => trip.to(ride, { at: step.stop, duration: 0.45 }, i + 0.55))
      trip.to({}, { duration: 0.7 })
    })
  }, { scope: root })

  return (
    <section className="journey" id="login" ref={root}>
      <div className="journey-stage">
        <div className="journey-head">
          <h2>Inside one login</h2>
          <p>What happens when you log in to SpringBites, with the code that does it.</p>
        </div>

        <div className="line" aria-hidden="true">
          <img src="/art/coach-side.webp" alt="" width="900" height="263" loading="lazy" />
          <ol>
            {loginStops.map((stop, i) => (
              <li className={login[active].stop === i ? 'is-here' : ''} key={stop}>{stop}</li>
            ))}
          </ol>
        </div>

        <ol className="steps">
          {login.map((step, i) => (
            <li className={i === active ? 'step is-active' : 'step'} key={step.title}>
              <div>
                <h3>{step.title}</h3>
                <p>{step.text}</p>
              </div>
              <figure>
                <figcaption>{step.file}</figcaption>
                <pre tabIndex={0}><code>{step.code}</code></pre>
              </figure>
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
}
