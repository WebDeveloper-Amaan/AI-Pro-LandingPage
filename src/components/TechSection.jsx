import useScrollReveal from '../hooks/useScrollReveal'

const techStack = [
  {
    icon: (
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        <polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2" />
      </svg>
    ),
    name: 'Streamlit',
    description: 'Developed an AI-powered attendance system using Streamlit, integrating frontend UI and backend logic within a single application.',
    tag: 'Platform',
  },
  {
    icon: (
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        <path d="M2 12s3-7 10-7 10 7 10 7-3 7-10 7-10-7-10-7z" />
        <circle cx="12" cy="12" r="3" />
      </svg>
    ),
    name: 'Face Recognition (Dlib)',
    description: 'High-accuracy facial recognition powered by Dlib and the FaceRecognition library for reliable biometric identification.',
    tag: 'Vision AI',
  },
  {
    icon: (
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        <path d="M12 1a3 3 0 0 0-3 3v8a3 3 0 0 0 6 0V4a3 3 0 0 0-3-3z" />
        <path d="M19 10v2a7 7 0 0 1-14 0v-2" />
        <line x1="12" y1="19" x2="12" y2="23" />
        <line x1="8" y1="23" x2="16" y2="23" />
      </svg>
    ),
    name: 'Voice Embeddings',
    description: 'AI-powered voice identification using Resemblyzer and Librosa to generate unique and secure voice signatures.',
    tag: 'Audio AI',
  },
  {
    icon: (
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        <path d="M18 10h-1.26A8 8 0 1 0 9 20h9a5 5 0 0 0 0-10z" />
      </svg>
    ),
    name: 'Supabase Cloud',
    description: 'Provides a real-time PostgreSQL database with built-in authentication and instant data synchronization for a seamless user experience.',
    tag: 'Storage',
  },
  // {
  //   icon: (
  //     <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
  //       <rect x="3" y="11" width="18" height="11" rx="2" ry="2" />
  //       <path d="M7 11V7a5 5 0 0 1 10 0v4" />
  //     </svg>
  //   ),
  //   name: 'End-to-End Encryption',
  //   description: 'AES-256 encryption ensures biometric data never leaves the safety net.',
  //   tag: 'Security',
  // },
  {
    icon: (
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        <polygon points="12 2 2 7 12 12 22 7 12 2" />
        <polyline points="2 17 12 22 22 17" />
        <polyline points="2 12 12 17 22 12" />
      </svg>
    ),
    name: 'Modular Architecture',
    description: 'Built using a component-based structure that allows independent development, easier debugging, and scalable system design.',
    tag: 'Engineering',
  },
]

const TechSection = () => {
  const sectionRef = useScrollReveal({})

  return (
    <section id="tech" className="relative bg-night py-28 md:py-36 overflow-hidden">
      {/* Decorative accent */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[700px] rounded-full bg-mint/[0.015] blur-[200px] pointer-events-none" />

      <div ref={sectionRef} className="max-w-5xl mx-auto px-5 md:px-8 relative">
        <div className="text-center mb-16 md:mb-20">
          <span className="text-xs font-semibold text-mint uppercase tracking-[0.2em] mb-4 block">Built To Last</span>
          <h2 className="font-heading text-3xl md:text-5xl font-bold text-white mb-5">
            The <span className="text-mint">Engineering</span> Under The Hood
          </h2>
          <p className="text-neutral-500 text-base max-w-lg mx-auto leading-relaxed">
            A well-designed and scalable system focused on performance, security, and maintainability.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {techStack.map((tech) => (
            <div
              key={tech.name}
              className="card-hover group relative bg-night-elevated border border-night-border rounded-2xl p-6 md:p-7 hover:border-mint/15 hover:bg-[#232323] transition-all duration-500"
            >
              <div className="tech-progress" />

              <div className="flex items-start gap-4 mb-4">
                <div className="shrink-0 w-10 h-10 rounded-xl bg-night-surface text-mint flex items-center justify-center border border-night-border group-hover:border-mint/20 transition-colors duration-400">
                  {tech.icon}
                </div>
                <div className="min-w-0">
                  <h4 className="font-heading text-sm font-bold text-white truncate">{tech.name}</h4>
                  <span className="text-[10px] font-mono font-medium text-mint bg-mint/10 px-1.5 py-0.5 rounded mt-1 inline-block">
                    {tech.tag}
                  </span>
                </div>
              </div>
              <p className="text-lg text-neutral-500 leading-relaxed">
                {tech.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default TechSection
