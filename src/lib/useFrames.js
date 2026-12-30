import { useEffect, useRef } from 'react'

// Loads a camera move or animation as a row of pictures and returns a function that
// draws the one for a progress between 0 and 1. The still picture stays on screen
// until the frames are ready, and stays for good on "reduce motion".
// `getFiles(small)` lists the pictures. They load when the canvas is two screens away.
export default function useFrames(canvasRef, getFiles) {
  const frames = useRef([])
  const last = useRef(0)

  useEffect(() => {
    const calm = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (calm || navigator.connection?.saveData) return

    let stopped = false
    const canvas = canvasRef.current

    const load = async () => {
      try {
        const images = await Promise.all(getFiles(window.innerWidth < 761).map((src) => {
          const image = new Image()
          image.src = src
          return image.decode().then(() => image)
        }))
        if (stopped) return
        frames.current = images
        canvas.width = images[0].naturalWidth
        canvas.height = images[0].naturalHeight
        draw(canvas, images, last.current)
        canvas.parentElement.classList.add('has-frames')
      } catch {
        // A frame failed to load: the still picture is already on screen.
      }
    }

    const near = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return
      near.disconnect()
      if (document.readyState === 'complete') load()
      else window.addEventListener('load', load, { once: true })
    }, { rootMargin: '200% 0px' })
    near.observe(canvas)

    return () => {
      stopped = true
      near.disconnect()
      window.removeEventListener('load', load)
    }
  }, [canvasRef, getFiles])

  return (progress) => {
    last.current = progress
    if (frames.current.length) draw(canvasRef.current, frames.current, progress)
  }
}

export const frameList = (folder, count, step = 1) => (
  Array.from({ length: Math.ceil(count / step) }, (_, i) => `/art/${folder}/${String(i * step).padStart(2, '0')}.webp`)
)

function draw(canvas, images, progress) {
  const image = images[Math.round(progress * (images.length - 1))]
  const context = canvas.getContext('2d')
  context.clearRect(0, 0, canvas.width, canvas.height)
  context.drawImage(image, 0, 0)
}
