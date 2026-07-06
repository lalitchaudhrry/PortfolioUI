import { Code2, Link2, Mail, ArrowUp } from 'lucide-react'

const SOCIAL_LINKS = [
  { label: 'GitHub', href: 'https://github.com/YOUR_USERNAME', icon: Code2 },
  { label: 'LinkedIn', href: 'https://linkedin.com/in/YOUR_USERNAME', icon: Link2 },
  { label: 'Email', href: 'mailto:lc7906798@gmail.com', icon: Mail },
]

function Footer() {
  const scrollToTop = () => window.scrollTo({ top: 0, behavior: 'smooth' })

  return (
    <footer className="border-t border-border px-6 py-10 mt-20">
      <div className="max-w-6xl mx-auto flex flex-col md:flex-row items-center justify-between gap-6">
        <div className="text-center md:text-left">
          <p className="text-gradient font-semibold text-base">Lalit Chaudhary</p>
          <p className="text-text-muted text-sm mt-1">
            Full Stack Developer — Java, Spring Boot, React
          </p>
        </div>

        <div className="flex items-center gap-4">
          {SOCIAL_LINKS.map(({ label, href, icon: Icon }) => (
            <a key={label} href={href} target="_blank" rel="noopener noreferrer" aria-label={label} className="glass rounded-full p-2.5 text-text-secondary hover:text-text-primary hover:bg-surface-hover transition-colors">
              <Icon size={18} />
            </a>
          ))}
        </div>

        <button onClick={scrollToTop} aria-label="Scroll to top" className="glass rounded-full p-2.5 text-text-secondary hover:text-text-primary hover:bg-surface-hover transition-colors">
          <ArrowUp size={18} />
        </button>
      </div>

      <p className="text-center text-text-muted text-xs mt-8">
        © {new Date().getFullYear()} Lalit Chaudhary. Built with Spring Boot, React & MySQL.
      </p>
    </footer>
  )
}

export default Footer