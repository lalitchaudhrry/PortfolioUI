import { motion } from 'framer-motion'

function GradientBlob() {
  return (
    <div className="absolute inset-0 -z-10 overflow-hidden">
      <motion.div
        className="absolute w-[28rem] h-[28rem] rounded-full blur-3xl opacity-60"
        style={{ background: 'var(--color-violet)', top: '-5%', left: '5%' }}
        animate={{
          x: [0, 40, -20, 0],
          y: [0, 30, -30, 0],
          scale: [1, 1.1, 0.95, 1],
        }}
        transition={{ duration: 18, repeat: Infinity, ease: 'easeInOut' }}
      />
      <motion.div
        className="absolute w-[24rem] h-[24rem] rounded-full blur-3xl opacity-50"
        style={{ background: 'var(--color-fuchsia)', top: '15%', right: '0%' }}
        animate={{
          x: [0, -30, 20, 0],
          y: [0, 40, -20, 0],
          scale: [1, 0.9, 1.15, 1],
        }}
        transition={{ duration: 22, repeat: Infinity, ease: 'easeInOut', delay: 1 }}
      />
      <motion.div
        className="absolute w-[26rem] h-[26rem] rounded-full blur-3xl opacity-45"
        style={{ background: 'var(--color-cyan)', bottom: '-10%', left: '25%' }}
        animate={{
          x: [0, 25, -35, 0],
          y: [0, -25, 25, 0],
          scale: [1, 1.05, 0.9, 1],
        }}
        transition={{ duration: 20, repeat: Infinity, ease: 'easeInOut', delay: 2 }}
      />
      <motion.div
        className="absolute w-[20rem] h-[20rem] rounded-full blur-3xl opacity-40"
        style={{ background: 'var(--color-indigo)', top: '40%', left: '45%' }}
        animate={{
          x: [0, -20, 30, 0],
          y: [0, 20, -20, 0],
        }}
        transition={{ duration: 25, repeat: Infinity, ease: 'easeInOut', delay: 0.5 }}
      />

      {/* Fade to background at the edges so blobs don't look like they're cut off */}
      <div
        className="absolute inset-0"
        style={{
          background:
            'radial-gradient(circle at center, transparent 0%, var(--color-background) 85%)',
        }}
      />
    </div>
  )
}

export default GradientBlob