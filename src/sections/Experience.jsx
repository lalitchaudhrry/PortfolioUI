import { useRef } from 'react'
import { job, route } from '../content'
import useFrames, { frameList } from '../lib/useFrames'
import { gsap, MOTION, useGSAP } from '../lib/gsap'

const deskFrames = (small) => (small ? frameList('desk-small', 12) : frameList('desk', 24))

export default function Experience() {
  const root = useRef(null)
  const canvas = useRef(null)
  const drawDesk = useFrames(canvas, deskFrames)

  useGSAP(() => {
    gsap.matchMedia().add(MOTION, () => {
      // The coach drives out of the computer while the sun comes up behind it.
      // On phones the scene is not pinned, so the drive starts when the scene itself appears.
      const drive = { at: 0 }
      const pinned = window.matchMedia('(min-width: 761px)').matches
      gsap.timeline({
        defaults: { ease: 'none' },
        scrollTrigger: pinned
          ? { trigger: '.job', start: 'top 45%', end: 'bottom bottom', scrub: 0.4 }
          : { trigger: '.desk', start: 'top 85%', end: 'top 25%', scrub: 0.4 },
      })
        .to(drive, { at: 1, duration: 1, onUpdate: () => drawDesk(drive.at) }, 0)
        .from('.job-sun', { yPercent: 60, duration: 0.7, ease: 'power1.out' }, 0)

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
        <div className="job-stage">
          <img className="job-sun" src="/art/sun.webp" alt="" width="1200" height="1200" />
          <h2>Now at HCLTech</h2>
          <div className="job-text">
            <div>
              <h3>{job.title}</h3>
              <p className="job-dates">{job.dates}</p>
            </div>
            <ul>
              {job.points.map((point) => <li key={point}>{point}</li>)}
            </ul>
          </div>
          <div className="desk">
            <picture>
              <source media="(max-width: 760px)" srcSet="/art/desk-small.webp" />
              <img src="/art/desk.webp" width="1440" height="810" loading="lazy" alt="A red railway coach driving out of the screen of a giant old computer in a field of marigolds" />
            </picture>
            <canvas ref={canvas} aria-hidden="true" />
          </div>
        </div>
      </div>

      <div className="garland" aria-hidden="true" />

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
