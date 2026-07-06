import { motion } from 'framer-motion'
import useFetchData from '../../hooks/useFetchData'
import { getAllProjects } from '../../services/api'
import ProjectCard from './ProjectCard'
import { slideFromRight } from '../../animations/motionVariants'

function Projects() {
  const { data: projects, loading, error } = useFetchData(getAllProjects, [])

  return (
    <section id="projects" className="py-24 px-6">
      <div className="max-w-5xl mx-auto">

        <motion.div
          variants={slideFromRight}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
        >
          <p className="text-text-secondary text-sm uppercase tracking-wide mb-3">Projects</p>
          <h2 className="text-3xl md:text-4xl font-bold mb-12">
            Things I've <span className="text-gradient">built</span>
          </h2>
        </motion.div>

        {loading && <p className="text-text-muted">Loading projects...</p>}

        {error && (
          <p className="text-text-muted text-sm">
            Couldn't load projects — make sure the backend is running.
          </p>
        )}

        {projects && projects.length === 0 && (
          <p className="text-text-muted text-sm">
            No projects added yet — seed some data to see them here.
          </p>
        )}

        {projects && projects.length > 0 && (
          <div className="grid md:grid-cols-2 gap-6">
            {projects.map((project, index) => (
              <ProjectCard key={project.id} project={project} index={index} />
            ))}
          </div>
        )}

      </div>
    </section>
  )
}

export default Projects