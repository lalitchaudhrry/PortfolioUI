import { motion } from 'framer-motion'
import useFetchData from '../../hooks/useFetchData'
import { getSkillsGrouped } from '../../services/api'
import { slideFromLeft, staggerContainer, scaleUp } from '../../animations/motionVariants'

function Skills() {
  const { data: groupedSkills, loading, error } = useFetchData(getSkillsGrouped, [])

  return (
    <section id="skills" className="py-24 px-6">
      <div className="max-w-5xl mx-auto">

        <motion.div
          variants={slideFromLeft}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
        >
          <p className="text-text-secondary text-sm uppercase tracking-wide mb-3">Skills</p>
          <h2 className="text-3xl md:text-4xl font-bold mb-12">
            Tools I <span className="text-gradient">work with</span>
          </h2>
        </motion.div>

        {loading && (
          <p className="text-text-muted">Loading skills...</p>
        )}

        {error && (
          <p className="text-text-muted text-sm">
            Couldn't load skills right now — make sure the backend is running.
          </p>
        )}

        {groupedSkills && Object.keys(groupedSkills).length === 0 && (
          <p className="text-text-muted text-sm">
            No skills added yet — seed some data to see them here.
          </p>
        )}

        {groupedSkills && (
          <motion.div
            variants={staggerContainer}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="grid md:grid-cols-2 gap-6"
          >
            {Object.entries(groupedSkills).map(([category, skills]) => (
              <motion.div key={category} variants={scaleUp} className="glass rounded-card p-6">
                <h3 className="font-semibold text-text-primary mb-4">{category}</h3>
                <div className="flex flex-wrap gap-2">
                  {skills.map((skill) => (
                    <span key={skill.id} className="text-sm px-3 py-1.5 rounded-pill border border-border text-text-secondary">
                      {skill.name}
                    </span>
                  ))}
                </div>
              </motion.div>
            ))}
          </motion.div>
        )}

      </div>
    </section>
  )
}

export default Skills