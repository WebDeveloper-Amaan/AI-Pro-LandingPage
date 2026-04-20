import { useEffect, useRef } from 'react'
import { gsap } from 'gsap'
import LandingPageImage from '../images/landingPage.png';

const ParticleCanvas = () => {
  const canvasRef = useRef(null)

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return
    const ctx = canvas.getContext('2d')
    let animId
    let particles = []
    const count = 60

    const resize = () => {
      canvas.width = canvas.offsetWidth
      canvas.height = canvas.offsetHeight
    }
    resize()
    window.addEventListener('resize', resize)

    for (let i = 0; i < count; i++) {
      particles.push({
        x: Math.random() * canvas.width,
        y: Math.random() * canvas.height,
        vx: (Math.random() - 0.5) * 0.3,
        vy: (Math.random() - 0.5) * 0.3,
        r: Math.random() * 1.5 + 0.5,
        alpha: Math.random() * 0.3 + 0.1,
      })
    }

    const draw = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height)
      for (let i = 0; i < particles.length; i++) {
        for (let j = i + 1; j < particles.length; j++) {
          const dx = particles[i].x - particles[j].x
          const dy = particles[i].y - particles[j].y
          const dist = Math.sqrt(dx * dx + dy * dy)
          if (dist < 120) {
            ctx.beginPath()
            ctx.moveTo(particles[i].x, particles[i].y)
            ctx.lineTo(particles[j].x, particles[j].y)
            ctx.strokeStyle = `rgba(45, 212, 168, ${0.06 * (1 - dist / 120)})`
            ctx.lineWidth = 0.5
            ctx.stroke()
          }
        }
      }
      for (const p of particles) {
        p.x += p.vx
        p.y += p.vy
        if (p.x < 0) p.x = canvas.width
        if (p.x > canvas.width) p.x = 0
        if (p.y < 0) p.y = canvas.height
        if (p.y > canvas.height) p.y = 0
        ctx.beginPath()
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2)
        ctx.fillStyle = `rgba(45, 212, 168, ${p.alpha})`
        ctx.fill()
      }
      animId = requestAnimationFrame(draw)
    }
    draw()

    return () => {
      cancelAnimationFrame(animId)
      window.removeEventListener('resize', resize)
    }
  }, [])

  return <canvas ref={canvasRef} className="hero-canvas" />
}

const HeroSection = () => {
  const containerRef = useRef(null)

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from('.hero-badge', { opacity: 0, y: 20, duration: 0.8, ease: 'power3.out', delay: 0.2 })
      gsap.from('.hero-title', { opacity: 0, y: 30, duration: 1, ease: 'power3.out', delay: 0.4 })
      gsap.from('.hero-desc', { opacity: 0, y: 25, duration: 0.9, ease: 'power3.out', delay: 0.6 })
      gsap.from('.hero-buttons', { opacity: 0, y: 20, duration: 0.8, ease: 'power3.out', delay: 0.8 })
      gsap.from('.hero-card-left', { opacity: 0, x: -60, rotate: -12, duration: 1, ease: 'power3.out', delay: 1 })
      gsap.from('.hero-card-right', { opacity: 0, x: 60, rotate: 10, duration: 1, ease: 'power3.out', delay: 1.1 })
      gsap.from('.hero-users', { opacity: 0, duration: 0.7, delay: 1.3 })
    }, containerRef)
    return () => ctx.revert()
  }, [])

  return (
    <section id="hero" ref={containerRef} className="relative min-h-screen flex flex-col items-center justify-center overflow-hidden bg-night grid-pattern">
      <ParticleCanvas />

      {/* Subtle radial glow */}
      <div className="absolute top-1/3 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] rounded-full bg-mint-glow blur-[120px] pointer-events-none" />

      <div className="relative z-10 text-center px-5 max-w-4xl mx-auto pt-28 pb-12">
        {/* Badge */}
        <div className="hero-badge inline-flex items-center gap-2 bg-white/[0.06] border border-white/[0.08] rounded-full px-4 py-2 mb-8">
          <span className="relative flex h-2 w-2">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-mint opacity-75" />
            <span className="relative inline-flex rounded-full h-2 w-2 bg-mint" />
          </span>
          <span className="text-xs font-semibold text-neutral-300 tracking-wide">Next-Gen Biometric Attendance</span>
        </div>

        {/* Title */}
        <h1 className="hero-title font-heading text-[clamp(2.5rem,6vw,5.5rem)] font-bold leading-[1.05] tracking-tight text-white mb-7">
          AI-Powered<br />
          Attendance Made{' '}
          <span className="text-mint relative">
            Effortless
            <svg className="absolute -bottom-2 left-0 w-full" height="8" viewBox="0 0 200 8" fill="none">
              <path d="M1 5.5C40.5 1.5 120 1.5 199 5.5" stroke="#2dd4a8" strokeWidth="2.5" strokeLinecap="round" />
            </svg>
          </span>
        </h1>

        {/* Description */}
        <p className="hero-desc text-neutral-400 text-lg md:text-xl max-w-xl mx-auto mb-10 leading-relaxed">
          Recognize every student with face recognition and verify their identity with voice biometrics — in seconds, not minutes.
        </p>

        {/* Buttons */}
        <div className="hero-buttons flex flex-col sm:flex-row items-center justify-center gap-4 mb-14">
          <a
            href="https://amaan-markify-ai.streamlit.app/"
            target="_blank"
            rel="noopener noreferrer"
            className="group inline-flex items-center gap-2.5 bg-mint text-night font-semibold text-sm px-7 py-4 rounded-xl hover:shadow-[0_0_40px_rgba(45,212,168,0.3)] hover:bg-mint-dark transition-all duration-400"
          >
            Get Started Free
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" className="group-hover:translate-x-0.5 transition-transform">
              <path d="M5 12h14M12 5l7 7-7 7" />
            </svg>
          </a>
          <a
            href="#journey"
            onClick={(e) => { e.preventDefault(); document.querySelector('#journey').scrollIntoView({ behavior: 'smooth' }) }}
            className="group inline-flex items-center gap-2 text-neutral-400 font-medium text-sm hover:text-white transition-colors"
          >
            <span className="flex items-center justify-center w-9 h-9 rounded-full border border-neutral-700 group-hover:border-mint group-hover:text-mint transition-colors">
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M12 5v14M19 12l-7 7-7-7" />
              </svg>
            </span>
            See How It Works
          </a>
        </div>

        {/* User avatars */}
        <div className="hero-users flex items-center justify-center gap-0">
          <div className="flex -space-x-3">
            {[1, 2, 3, 4].map((i) => (
              <img
                key={i}
                src={`https://i.pravatar.cc/44?img=${i + 10}`}
                alt="User"
                className="w-9 h-9 rounded-full border-[2px] border-[#0a0a0a] object-cover"
              />
            ))}
          </div>
          <div className="ml-4">
            <div className="flex items-center gap-1 mb-0.5">
              {[1, 2, 3, 4, 5].map((s) => (
                <svg key={s} width="14" height="14" viewBox="0 0 24 24" fill="#2dd4a8">
                  <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" />
                </svg>
              ))}
            </div>
            <p className="text-xs text-neutral-500 font-medium">Trusted by 2,400+ educators</p>
          </div>
        </div>
      </div>

      {/* Floating cards */}
      <div className="hero-card-left absolute left-4 xl:left-12 top-[28%] w-56 xl:w-72 glass rounded-2xl p-2.5 hidden md:block" style={{ animation: 'float-card-1 6s ease-in-out infinite' }}>
        <div className="bg-night-surface rounded-xl overflow-hidden">
          <img src={LandingPageImage} alt="Classroom" className="w-full h-32 xl:h-40 object-cover" />
          <div className="p-4">
            <div className="flex items-center justify-between mb-2">
              <span className="text-[10px] font-mono text-mint bg-mint/10 px-2 py-0.5 rounded-md">FACE ID</span>
              <span className="text-[10px] text-neutral-500 font-mono">12/30</span>
            </div>
            <div className="h-1.5 bg-night-elevated rounded-full overflow-hidden">
              <div className="h-full w-[40%] bg-mint rounded-full" />
            </div>
          </div>
        </div>
      </div>

      <div className="hero-card-right absolute right-4 xl:right-12 top-[45%] w-56 xl:w-72 glass rounded-2xl p-2.5 hidden md:block" style={{ animation: 'float-card-2 7s ease-in-out infinite' }}>
        <div className="bg-night-surface rounded-xl overflow-hidden">
          <img src="https://images.unsplash.com/photo-1665396697251-05a3a49515a7?q=80&w=1074&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D" alt="Voice biometrics" className="w-full h-32 xl:h-40 object-cover" />
          <div className="p-4">
            <div className="flex items-center gap-1 mb-2">
              {[0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11].map((i) => (
                <div
                  key={i}
                  className="w-[2px] rounded-full bg-mint"
                  style={{
                    height: `${Math.random() * 18 + 3}px`,
                    animation: `wave-bars ${0.8 + Math.random() * 0.6}s ease-in-out infinite`,
                    animationDelay: `${i * 0.05}s`,
                  }}
                />
              ))}
            </div>
            <div className="flex items-center justify-between">
              <span className="text-[10px] font-mono text-mint bg-mint/10 px-2 py-0.5 rounded-md">VOICE ID</span>
              <span className="text-[10px] text-neutral-500 font-mono">97% match</span>
            </div>
          </div>
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 animate-bounce">
        <span className="text-[10px] font-medium text-neutral-600 uppercase tracking-widest">Scroll</span>
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#555" strokeWidth="2" strokeLinecap="round">
          <path d="M12 5v14M5 12l7 7 7-7" />
        </svg>
      </div>
    </section>
  )
}

export default HeroSection
