import { useEffect, useRef, useState } from 'react'
import { motion, useInView } from 'framer-motion'

const STATS = [
  { value: 3, suffix: '+', label: 'Projects Built' },
  { value: 1, suffix: ' Year', label: 'Industry Experience' },
  { value: 10, suffix: '+', label: 'Technologies' },
]

function Counter({ value, suffix }) {
  const [count, setCount] = useState(0)
  const ref = useRef(null)
  const inView = useInView(ref, { once: true })

  useEffect(() => {
    if (!inView) return
    let start = 0
    const duration = 1500
    const step = duration / value
    const timer = setInterval(() => {
      start += 1
      setCount(start)
      if (start >= value) clearInterval(timer)
    }, step)
    return () => clearInterval(timer)
  }, [inView, value])

  return (
    <span ref={ref} className="text-4xl md:text-5xl font-bold text-gradient">
      {count}{suffix}
    </span>
  )
}

function StatCounter() {
  return (
    <div className="grid grid-cols-3 gap-6 mt-16 py-8 border-y border-border">
      {STATS.map(({ value, suffix, label }, index) => (
        <motion.div
          key={label}
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: index * 0.1 }}
          className="text-center"
        >
          <Counter value={value} suffix={suffix} />
          <p className="text-text-muted text-sm mt-2">{label}</p>
        </motion.div>
      ))}
    </div>
  )
}

export default StatCounter