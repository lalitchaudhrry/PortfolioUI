import { useRef } from 'react'
import { job, route } from '../content'
import { gsap, MOTION, useGSAP } from '../lib/gsap'

export default function Experience() {
  const root = useRef(null)

  useGSAP(() => {
    gsap.matchMedia().add(MOTION, () => {
      gsap.from('.job-sun', {
        yPercent: 55,
        ease: 'none',
        scrollTrigger: { trigger: '.job', start: 'top bottom', end: 'center center', scrub: 0.5 },
      })
      gsap.from('.job-cloud', {
        xPercent: -30,
        ease: 'none',
        scrollTrigger: { trigger: '.job', start: 'top bottom', end: 'bottom top', scrub: 0.5 },
      })

      // The coach rides the line, and each station lights up as it passes.
      const ride = gsap.timeline({
        defaults: { ease: 'none' },
        scrollTrigger: { trigger: '.route', start: 'top 78%', end: 'top 22%', scrub: 0.5 },
      })
      ride.fromTo('.route', { '--ride': 0 }, { '--ride': 1, duration: 1 }, 0)
      gsap.utils.toArray('.station').forEach((station, i, all) => {
        ride.from(station.querySelector('.board'), { rotateX: -88, duration: 0.18, ease: 'back.out(1.6)' }, (i / all.length) * 0.95)
      })
    })
  }, { scope: root })

  return (
    <section className="experience" id="experience" ref={root}>
      <div className="job">
        <div className="job-sun">
          <img src="/art/sun.webp" alt="" width="1200" height="1200" />
          <h2>Now at HCLTech</h2>
          <img className="job-cloud" src="/art/puff-b-day.webp" alt="" width="900" height="700" loading="lazy" />
        </div>
        <div className="job-text">
          <h3>{job.title}</h3>
          <p className="job-dates">{job.dates}</p>
          <ul>
            {job.points.map((point) => <li key={point}>{point}</li>)}
          </ul>
        </div>
      </div>

      <h3 className="route-title">How I got here</h3>
      <div className="route">
        <div className="track" aria-hidden="true">
          <img className="track-coach" src="/art/coach-side.webp" alt="" width="900" height="263" loading="lazy" />
        </div>
        <ol>
          {route.map((stop) => (
            <li className="station" key={stop.english}>
              <div className="board">
                <span lang="hi">{stop.hindi}</span>
                <strong>{stop.english}</strong>
              </div>
              <p className="station-when">{stop.when}</p>
              <p className="station-what">{stop.what}</p>
              <p>{stop.detail}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
}
