const TECH_STACK = [
    'Java', 'Spring Boot', 'React', 'MySQL', 'Tailwind CSS',
    'Hibernate', 'REST APIs', 'Python', 'LangChain', 'Docker', 'Git',
  ]
  
  function TechMarquee() {
    return (
      <div className="py-16 overflow-hidden relative border-y border-border">
        <div className="absolute left-0 top-0 bottom-0 w-32 z-10 pointer-events-none" style={{ background: 'linear-gradient(to right, var(--color-background), transparent)' }} />
        <div className="absolute right-0 top-0 bottom-0 w-32 z-10 pointer-events-none" style={{ background: 'linear-gradient(to left, var(--color-background), transparent)' }} />
  
        <div className="flex overflow-hidden select-none">
          <div className="flex shrink-0 items-center" style={{ animation: 'marquee-left 40s linear infinite' }}>
            {[...TECH_STACK, ...TECH_STACK].map((tech, i) => (
              <span
                key={i}
                className="text-4xl md:text-6xl font-bold mx-8 whitespace-nowrap shrink-0 transition-colors duration-300 hover:text-transparent"
                style={{
                  color: 'transparent',
                  WebkitTextStroke: '1px rgba(255,255,255,0.15)',
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.backgroundImage = 'var(--gradient-text)'
                  e.currentTarget.style.WebkitBackgroundClip = 'text'
                  e.currentTarget.style.backgroundClip = 'text'
                  e.currentTarget.style.WebkitTextStroke = '0px'
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.backgroundImage = 'none'
                  e.currentTarget.style.WebkitTextStroke = '1px rgba(255,255,255,0.15)'
                }}
              >
                {tech}
              </span>
            ))}
          </div>
        </div>
      </div>
    )
  }
  
  export default TechMarquee