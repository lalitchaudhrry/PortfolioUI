import { motion } from 'framer-motion'
import { Code2, GraduationCap, Rocket } from 'lucide-react'
import StatCounter from '../ui/StatCounter'
import { blurIn, staggerContainer, fadeUp } from '../../animations/motionVariants'

const HIGHLIGHTS = [
  {
    icon: Code2,
    title: 'Full Stack Development',
    description: 'Java, Spring Boot, React, MySQL — building complete applications end to end.',
  },
  {
    icon: GraduationCap,
    title: 'B.Tech CSE Graduate',
    description: 'Galgotias University, Batch 2022–26.',
  },
  {
    icon: Rocket,
    title: 'Exploring Agentic AI',
    description: 'Expanding into Python, LangChain, and AI-driven systems.',
  },
]

function About() {
  return (
    <section id="about" className="py-24 px-6">
      <div className="max-w-5xl mx-auto">

        <motion.div
          variants={blurIn}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
        >
          <p className="text-text-secondary text-sm uppercase tracking-wide mb-3">About Me</p>
          <h2 className="text-3xl md:text-4xl font-bold mb-6">
            Turning ideas into <span className="text-gradient">working software</span>
          </h2>
          <p className="text-text-secondary text-lg max-w-2xl leading-relaxed">
            I'm a Java Full Stack developer currently working as an Academic Trainee at HCL
            Technologies, where I build backend systems with Spring Boot and frontend
            interfaces with React. Outside of work, I build full-stack projects end to end —
            from database design to deployment — and I'm actively exploring freelancing and
            the Agentic AI ecosystem.
          </p>
        </motion.div>

        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="grid md:grid-cols-3 gap-6 mt-16"
        >
          {HIGHLIGHTS.map(({ icon: Icon, title, description }) => (
            <motion.div key={title} variants={fadeUp} className="glass rounded-card p-6">
              <div className="w-10 h-10 rounded-full bg-[image:var(--gradient-aurora-soft)] flex items-center justify-center mb-4">
                <Icon size={20} className="text-violet" />
              </div>
              <h3 className="font-semibold text-text-primary mb-2">{title}</h3>
              <p className="text-text-secondary text-sm leading-relaxed">{description}</p>
            </motion.div>
          ))}
        </motion.div>

        <StatCounter />

      </div>
    </section>
  )
}

export default About