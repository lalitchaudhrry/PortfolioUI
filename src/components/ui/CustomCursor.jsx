import { useEffect } from 'react'
import { motion, useMotionValue, useSpring } from 'framer-motion'

function CustomCursor() {
  const mouseX = useMotionValue(-100)
  const mouseY = useMotionValue(-100)

  // Glow trails the mouse with a very light spring — just enough to feel alive
  const glowX = useSpring(mouseX, { stiffness: 500, damping: 35, mass: 0.3 })
  const glowY = useSpring(mouseY, { stiffness: 500, damping: 35, mass: 0.3 })

  useEffect(() => {
    const move = (e) => {
      mouseX.set(e.clientX)
      mouseY.set(e.clientY)
    }
    window.addEventListener('mousemove', move)
    return () => window.removeEventListener('mousemove', move)
  }, [mouseX, mouseY])

  return (
    <>
      {/* Main dot — instant, no spring, snaps directly to mouse */}
      <motion.div
        className="fixed top-0 left-0 w-3 h-3 rounded-full pointer-events-none z-[9999]"
        style={{
          x: mouseX,
          y: mouseY,
          translateX: '-50%',
          translateY: '-50%',
          background: 'var(--gradient-aurora)',
        }}
      />

      {/* Glow — slight spring lag, softer and bigger */}
      <motion.div
        className="fixed top-0 left-0 w-10 h-10 rounded-full pointer-events-none z-[9998] blur-md opacity-35"
        style={{
          x: glowX,
          y: glowY,
          translateX: '-50%',
          translateY: '-50%',
          background: 'var(--gradient-aurora)',
        }}
      />
    </>
  )
}

export default CustomCursor