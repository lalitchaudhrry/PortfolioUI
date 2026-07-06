import { useState } from 'react'
import { motion } from 'framer-motion'
import { Mail, Send, Loader2, CheckCircle2, AlertCircle } from 'lucide-react'
import { submitContactForm } from '../../services/api'
import { blurIn, scaleUp } from '../../animations/motionVariants'

const INITIAL_FORM = { name: '', email: '', subject: '', message: '' }

function Contact() {
  const [form, setForm] = useState(INITIAL_FORM)
  const [errors, setErrors] = useState({})
  const [status, setStatus] = useState('idle') // idle | submitting | success | error

  const handleChange = (e) => {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }))
  }

  const validate = () => {
    const next = {}
    if (!form.name.trim()) next.name = 'Name is required'
    else if (form.name.length > 100) next.name = 'Name must be under 100 characters'

    if (!form.email.trim()) next.email = 'Email is required'
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) next.email = 'Enter a valid email'

    if (!form.subject.trim()) next.subject = 'Subject is required'
    else if (form.subject.length > 150) next.subject = 'Subject must be under 150 characters'

    if (!form.message.trim()) next.message = 'Message is required'
    else if (form.message.length > 2000) next.message = 'Message must be under 2000 characters'

    setErrors(next)
    return Object.keys(next).length === 0
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    if (!validate()) return

    setStatus('submitting')
    try {
      await submitContactForm(form)
      setStatus('success')
      setForm(INITIAL_FORM)
    } catch {
      setStatus('error')
    }
  }

  const inputClass =
    'w-full bg-surface border border-border rounded-button px-4 py-3 text-sm text-text-primary placeholder:text-text-muted focus:outline-none focus:border-violet transition-colors'

  return (
    <section id="contact" className="py-24 px-6">
      <div className="max-w-3xl mx-auto">
        <motion.div
          variants={blurIn}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
        >
          <p className="text-text-secondary text-sm uppercase tracking-wide mb-3">Contact</p>
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            Let's <span className="text-gradient">build something</span>
          </h2>
          <p className="text-text-secondary mb-12">
            Have a project in mind, or just want to connect? My inbox is open.
          </p>
        </motion.div>

        <motion.form
          onSubmit={handleSubmit}
          variants={scaleUp}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="glass rounded-card p-6 md:p-8 space-y-5"
        >
          <div className="grid md:grid-cols-2 gap-5">
            <div>
              <input
                name="name"
                value={form.name}
                onChange={handleChange}
                placeholder="Your name"
                className={inputClass}
              />
              {errors.name && <p className="text-fuchsia text-xs mt-1.5">{errors.name}</p>}
            </div>
            <div>
              <input
                name="email"
                value={form.email}
                onChange={handleChange}
                placeholder="Your email"
                className={inputClass}
              />
              {errors.email && <p className="text-fuchsia text-xs mt-1.5">{errors.email}</p>}
            </div>
          </div>

          <div>
            <input
              name="subject"
              value={form.subject}
              onChange={handleChange}
              placeholder="Subject"
              className={inputClass}
            />
            {errors.subject && <p className="text-fuchsia text-xs mt-1.5">{errors.subject}</p>}
          </div>

          <div>
            <textarea
              name="message"
              value={form.message}
              onChange={handleChange}
              placeholder="Tell me about your project, opportunity, or idea..."
              rows={5}
              className={`${inputClass} resize-none`}
            />
            {errors.message && <p className="text-fuchsia text-xs mt-1.5">{errors.message}</p>}
          </div>

          <button
            type="submit"
            disabled={status === 'submitting'}
            className="w-full bg-[image:var(--gradient-aurora)] rounded-pill px-6 py-3.5 font-medium flex items-center justify-center gap-2 hover:opacity-90 transition-opacity disabled:opacity-60"
          >
            {status === 'submitting' ? (
              <>
                <Loader2 size={18} className="animate-spin" />
                Sending...
              </>
            ) : (
              <>
                <Send size={18} />
                Send Message
              </>
            )}
          </button>

          {status === 'success' && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="flex items-center gap-2 text-sm text-cyan justify-center"
            >
              <CheckCircle2 size={16} />
              Thanks for reaching out! I'll get back to you soon.
            </motion.div>
          )}

          {status === 'error' && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="flex items-center gap-2 text-sm text-fuchsia justify-center"
            >
              <AlertCircle size={16} />
              Something went wrong. Please try again or email me directly.
            </motion.div>
          )}
        </motion.form>

        <div className="flex items-center justify-center gap-2 mt-6 text-text-muted text-sm">
          <Mail size={16} />
          <a href="mailto:lc7906798@gmail.com" className="hover:text-text-primary transition-colors">
            lc7906798@gmail.com
          </a>
        </div>
      </div>
    </section>
  )
}

export default Contact