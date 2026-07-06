import { Link } from 'react-router-dom'
import { motion, useMotionValue, useSpring, useTransform } from 'framer-motion'
import { ArrowUpRight } from 'lucide-react'
import { useRef } from 'react'

function ProjectCard({ project, index = 0 }) {
  const { title, slug, shortDescription, techStack, thumbnailUrl } = project

  const cardRef = useRef(null)
  const mouseX = useMotionValue(0)
  const mouseY = useMotionValue(0)

  const rotateX = useSpring(useTransform(mouseY, [-0.5, 0.5], [8, -8]), { stiffness: 200, damping: 20 })
  const rotateY = useSpring(useTransform(mouseX, [-0.5, 0.5], [-8, 8]), { stiffness: 200, damping: 20 })
  const glowX = useTransform(mouseX, [-0.5, 0.5], ['0%', '100%'])
  const glowY = useTransform(mouseY, [-0.5, 0.5], ['0%', '100%'])

  const handleMouseMove = (e) => {
    const rect = cardRef.current?.getBoundingClientRect()
    if (!rect) return
    mouseX.set((e.clientX - rect.left) / rect.width - 0.5)
    mouseY.set((e.clientY - rect.top) / rect.height - 0.5)
  }

  const handleMouseLeave = () => {
    mouseX.set(0)
    mouseY.set(0)
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5, delay: index * 0.1 }}
      style={{ perspective: 1000 }}
    >
      <motion.div
        ref={cardRef}
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
        style={{ rotateX, rotateY, transformStyle: 'preserve-3d' }}
        className="relative group"
      >
        {/* Dynamic glow that follows cursor */}
        <motion.div
          className="absolute inset-0 rounded-card opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none z-0"
          style={{
            background: `radial-gradient(circle at ${glowX} ${glowY}, rgba(139,92,246,0.15), transparent 60%)`,
          }}
        />

        <Link to={`/projects/${slug}`} className="glass rounded-card overflow-hidden block relative z-10">
          <div className="aspect-video bg-[image:var(--gradient-aurora-soft)] overflow-hidden">
            {thumbnailUrl ? (
              <img src={thumbnailUrl} alt={title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
            ) : (
              <div className="w-full h-full flex items-center justify-center text-text-muted text-sm">
                No preview image yet
              </div>
            )}
          </div>

          <div className="p-6">
            <div className="flex items-start justify-between gap-3">
              <h3 className="font-semibold text-lg text-text-primary">{title}</h3>
              <ArrowUpRight size={18} className="text-text-muted group-hover:text-violet group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all flex-shrink-0 mt-1" />
            </div>

            <p className="text-text-secondary text-sm mt-2 leading-relaxed line-clamp-2">
              {shortDescription}
            </p>

            <div className="flex flex-wrap gap-2 mt-4">
              {techStack?.slice(0, 4).map((tech) => (
                <span key={tech} className="text-xs px-2.5 py-1 rounded-pill border border-border text-text-muted">
                  {tech}
                </span>
              ))}
              {techStack?.length > 4 && (
                <span className="text-xs px-2.5 py-1 text-text-muted">
                  +{techStack.length - 4} more
                </span>
              )}
            </div>
          </div>
        </Link>
      </motion.div>
    </motion.div>
  )
}

export default ProjectCard