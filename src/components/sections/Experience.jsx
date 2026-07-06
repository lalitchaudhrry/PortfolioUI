import { motion } from 'framer-motion'
import { Briefcase, Laptop } from 'lucide-react'
import { slideFromLeft, fadeUp } from '../../animations/motionVariants'

const TIMELINE = [
  {
    icon: Briefcase,
    role: 'Java Full Stack Academic Trainee',
    company: 'HCL Technologies, Noida',
    period: 'Apr 2026 — Present',
    description:
      'Building full-stack applications with Spring Boot, React, Vite, and Tailwind CSS. Completed a 3-month internship with a contract extension into mid-2026, working within enterprise environment constraints and corporate dev workflows.',
  },
  {
    icon: Laptop,
    role: 'Freelance Full Stack Developer',
    company: 'Fiverr & Upwork',
    period: 'Ongoing',
    description:
      'Offering Java Full Stack development services, while expanding into Agentic AI and the Python/LangChain ecosystem to broaden the freelance offering.',
  },
]

function Experience() {
  return (
    <section id="experience" className="py-24 px-6">
      <div className="max-w-4xl mx-auto">

        <motion.div
          variants={fadeUp}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
        >
          <p className="text-text-secondary text-sm uppercase tracking-wide mb-3">Experience</p>
          <h2 className="text-3xl md:text-4xl font-bold mb-12">
            Where I've <span className="text-gradient">spent my time</span>
          </h2>
        </motion.div>

        <div className="relative">
          <div
            className="absolute left-5 top-2 bottom-2 w-px hidden md:block"
            style={{ background: 'var(--gradient-aurora)' }}
          />

          <div className="space-y-8">
            {TIMELINE.map(({ icon: Icon, role, company, period, description }) => (
              <motion.div
                key={role}
                variants={slideFromLeft}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                className="relative md:pl-16"
              >
                <div className="absolute left-0 top-0 hidden md:flex w-10 h-10 rounded-full glass items-center justify-center">
                  <Icon size={18} className="text-violet" />
                </div>

                <div className="glass rounded-card p-6">
                  <div className="flex flex-wrap items-center gap-2 mb-1">
                    <h3 className="font-semibold text-text-primary">{role}</h3>
                    <span className="text-text-muted text-sm">· {company}</span>
                  </div>
                  <p className="text-violet text-sm mb-3">{period}</p>
                  <p className="text-text-secondary text-sm leading-relaxed">{description}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>

      </div>
    </section>
  )
}

export default Experience