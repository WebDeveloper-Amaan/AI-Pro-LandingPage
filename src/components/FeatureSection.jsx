import useScrollReveal from '../hooks/useScrollReveal'

const FaceIcon = () => (
  <div className="w-12 h-12 rounded-2xl bg-mint/10 flex items-center justify-center">
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#2dd4a8" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
      <rect x="3" y="3" width="18" height="18" rx="2" />
      <path d="M9 9h.01M15 9h.01M9.5 15a3.5 3.5 0 0 0 5 0" />
    </svg>
  </div>
)

const VoiceIcon = () => (
  <div className="w-12 h-12 rounded-2xl bg-mint/10 flex items-center justify-center">
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#2dd4a8" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
      <path d="M12 1a3 3 0 0 0-3 3v8a3 3 0 0 0 6 0V4a3 3 0 0 0-3-3z" />
      <path d="M19 10v2a7 7 0 0 1-14 0v-2" />
      <line x1="12" y1="19" x2="12" y2="23" />
      <line x1="8" y1="23" x2="16" y2="23" />
    </svg>
  </div>
)

const QRIcon = () => (
  <div className="w-12 h-12 rounded-2xl bg-mint/10 flex items-center justify-center">
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#2dd4a8" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
      <rect x="3" y="3" width="7" height="7" rx="1" />
      <rect x="14" y="3" width="7" height="7" rx="1" />
      <rect x="3" y="14" width="7" height="7" rx="1" />
      <line x1="14" y1="17" x2="21" y2="17" />
      <line x1="21" y1="14" x2="21" y2="21" />
      <line x1="17" y1="14" x2="17" y2="21" />
      <line x1="14" y1="14" x2="21" y2="21" />
    </svg>
  </div>
)

const features = [
  {
    icon: <FaceIcon />,
    title: 'AI Face Recognition',
    description: 'Advanced neural networks recognize every student from a single class photo. Instant, accurate attendance without roll calls.',
    tag: 'Computer Vision',
  },
  {
    icon: <VoiceIcon />,
    title: 'Voice Biometric ID',
    description: 'Students verify by saying "Present" — our audio-AI matches unique voice embeddings against stored biometric signatures in real-time.',
    tag: 'Audio AI',
  },
  {
    icon: <QRIcon />,
    title: 'QR-Driven Enrollment',
    description: 'Course codes generate unique QR codes for instant student enrollment. No more manual entry or data management headaches.',
    tag: 'Instant Access',
  },
]

const FeatureSection = () => {
  const sectionRef = useScrollReveal({})

  return (
    <section id="features" className="relative bg-night-soft py-28 md:py-36 overflow-hidden">
      {/* Background accent */}
      <div className="absolute top-0 right-0 w-[500px] h-[500px] rounded-full bg-mint/[0.02] blur-[150px] pointer-events-none" />

      <div ref={sectionRef} className="max-w-6xl mx-auto px-5 md:px-8">
        <div className="text-center mb-16 md:mb-20">
          <span className="text-xs font-semibold text-mint uppercase tracking-[0.2em] mb-4 block">Core Features</span>
          <h2 className="font-heading text-3xl md:text-5xl font-bold text-white mb-5">
            Three Pillars of <span className="text-mint">Smart</span> Attendance
          </h2>
          <p className="text-neutral-500 text-base md:text-lg max-w-xl mx-auto leading-relaxed">
            Every feature is built to eliminate friction. Attendance should be invisible, not an obstacle.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          {features.map((f) => (
            <div
              key={f.title}
              className="card-hover group relative bg-night-elevated border border-night-border rounded-3xl p-8 md:p-10 hover:border-mint/20 hover:bg-[#232323] transition-all duration-500 cursor-default"
            >
              {/* Accent bar */}
              <div className="feature-accent-bar" />

              <div className="mb-6">{f.icon}</div>
              <h3 className="font-heading text-xl font-bold text-white mb-3">{f.title}</h3>
              <p className="text-sm text-neutral-500 leading-relaxed mb-6">{f.description}</p>
              <span className="inline-flex text-[11px] font-mono font-semibold text-mint bg-mint/10 px-3 py-1 rounded-lg">
                {f.tag}
              </span>

              {/* Arrow */}
              <div className="absolute top-8 right-8 w-8 h-8 rounded-full bg-white/[0.03] flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-400">
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#2dd4a8" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M7 17L17 7M17 7H7M17 7v10" />
                </svg>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default FeatureSection
