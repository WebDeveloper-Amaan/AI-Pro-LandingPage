import useScrollReveal from '../hooks/useScrollReveal'

const CtaSection = () => {
  const ref = useScrollReveal({})

  return (
    <section className="relative overflow-hidden bg-night-soft py-28 md:py-36 border-t border-night-border">
      {/* Decorative circles */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] rounded-full border border-mint/[0.06] pointer-events-none" />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[700px] rounded-full border border-mint/[0.04] pointer-events-none" />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[900px] h-[900px] rounded-full border border-mint/[0.02] pointer-events-none" />

      <div ref={ref} className="max-w-3xl mx-auto px-5 md:px-8 text-center relative">
        <div className="inline-flex items-center justify-center w-16 h-16 rounded-2xl bg-mint/10 border border-mint/20 mb-8">
          <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="#2dd4a8" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
            <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14" />
            <polyline points="22 4 12 14.01 9 11.01" />
          </svg>
        </div>

        <h2 className="font-heading text-3xl md:text-5xl lg:text-6xl font-bold text-white mb-6 leading-tight">
          Ready to Upgrade Your<br />
          <span className="text-mint">Classroom</span>?
        </h2>

        <p className="text-neutral-500 text-base md:text-lg max-w-lg mx-auto mb-10 leading-relaxed">
          Join thousands of educators who have simplified their day with Markify. The smartest AI-powered attendance system is one click away.
        </p>

        <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
          <a
            href="https://amaan-markify-ai.streamlit.app/"
            target="_blank"
            rel="noopener noreferrer"
            className="group inline-flex items-center gap-2.5 bg-mint text-night font-semibold text-sm px-8 py-4 rounded-xl hover:shadow-[0_0_60px_rgba(45,212,168,0.25)] hover:bg-mint-dark transition-all duration-400"
          >
            Start AI Attendance Now
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" className="group-hover:translate-x-0.5 transition-transform">
              <path d="M5 12h14M12 5l7 7-7 7" />
            </svg>
          </a>
          <a
            href="#features"
            onClick={(e) => { e.preventDefault(); document.querySelector('#features').scrollIntoView({ behavior: 'smooth' }) }}
            className="inline-flex items-center gap-2 border border-night-border text-neutral-400 font-medium text-sm px-6 py-4 rounded-xl hover:border-mint/30 hover:text-white transition-all duration-300"
          >
            Explore Features
          </a>
        </div>
      </div>
    </section>
  )
}

export default CtaSection
