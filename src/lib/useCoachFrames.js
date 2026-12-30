import { useEffect, useRef } from 'react'

const FRAME_COUNT = 30

// Loads the camera move around the coach as 30 pictures and returns a function
// that draws the one for a progress between 0 and 1. The still picture stays on
// screen until the frames are ready, and stays for good on "reduce motion".
export default function useCoachFrames(canvasRef) {
  const frames = useRef([])
  const last = useRef(0)

  useEffect(() => {
    const calm = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (calm || navigator.connection?.saveData) return

    let stopped = false
    const small = window.innerWidth < 700
    const step = small ? 2 : 1

    const load = async () => {
      const jobs = []
      for (let i = 0; i < FRAME_COUNT; i += step) {
        const image = new Image()
        image.src = `/art/coach${small ? '-small' : ''}/${String(i).padStart(2, '0')}.webp`
        jobs.push(image.decode().then(() => image))
      }
      try {
        const images = await Promise.all(jobs)
        if (stopped) return
        frames.current = images
        const canvas = canvasRef.current
        canvas.width = images[0].naturalWidth
        canvas.height = images[0].naturalHeight
        draw(canvas, images, last.current)
        canvas.parentElement.classList.add('has-frames')
      } catch {
        // A frame failed to load: the still picture is already on screen.
      }
    }

    if (document.readyState === 'complete') load()
    else window.addEventListener('load', load, { once: true })
    return () => {
      stopped = true
      window.removeEventListener('load', load)
    }
  }, [canvasRef])

  return (progress) => {
    last.current = progress
    if (frames.current.length) draw(canvasRef.current, frames.current, progress)
  }
}

function draw(canvas, images, progress) {
  const image = images[Math.round(progress * (images.length - 1))]
  const context = canvas.getContext('2d')
  context.clearRect(0, 0, canvas.width, canvas.height)
  context.drawImage(image, 0, 0)
}
