import { motion } from 'framer-motion'
import GradientBlob from '../three/GradientBlob'
import useTypewriter from '../../hooks/useTypewriter'

const TYPEWRITER_WORDS = [
  'Full Stack Developer',
  'Java Spring Boot',
  'React Engineer',
  'Open to Opportunities',
  'Building in Public',
]

function Hero() {
  const typedText = useTypewriter(TYPEWRITER_WORDS)

  return (
    <section className="relative min-h-screen flex items-center px-6 overflow-hidden">
      <GradientBlob />

      <div className="relative max-w-4xl mx-auto md:mx-0 text-center md:text-left">
        <motion.p
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-text-secondary text-sm md:text-base mb-4 tracking-wide uppercase h-6"
        >
          {typedText}
          <span className="animate-pulse text-violet ml-0.5">|</span>
        </motion.p>

        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.1 }}
          className="text-5xl md:text-7xl font-bold leading-tight"
        >
          Hi, I'm <span className="text-gradient">Lalit Chaudhary</span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.2 }}
          className="text-text-secondary text-lg mt-6 max-w-xl mx-auto md:mx-0"
        >
          I build full-stack web applications with Java, Spring Boot, React, and a growing
          interest in AI-driven systems.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.3 }}
          className="flex flex-wrap gap-4 mt-8 justify-center md:justify-start"
        >
          <a href="#projects" className="bg-[image:var(--gradient-aurora)] rounded-pill px-6 py-3 font-medium hover:opacity-90 transition-opacity">
            View My Work
          </a>
          <a href="#contact" className="glass rounded-pill px-6 py-3 font-medium hover:bg-surface-hover transition-colors">
            Get In Touch
          </a>
        </motion.div>
      </div>
    </section>
  )
}

export default Hero