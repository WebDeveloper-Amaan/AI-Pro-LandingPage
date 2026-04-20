import { useState, useEffect, useCallback } from 'react'

const navLinks = [
  { label: 'Home', href: '#hero' },
  { label: 'Features', href: '#features' },
  { label: 'Journey', href: '#journey' },
  { label: 'Tech Stack', href: '#tech' },
]

const Navbar = () => {
  const [scrolled, setScrolled] = useState(false)
  const [mobileOpen, setMobileOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 30)
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  const handleNav = useCallback((e, href) => {
    e.preventDefault()
    setMobileOpen(false)
    const el = document.querySelector(href)
    if (el) el.scrollIntoView({ behavior: 'smooth' })
  }, [])

  return (
    <>
      <nav
        className={`fixed top-4 left-1/2 -translate-x-1/2 z-50 w-[calc(100%-2rem)] max-w-[1100px] rounded-2xl px-5 md:px-7 py-4 flex items-center justify-between transition-all duration-500 ${
          scrolled
            ? 'nav-glass bg-black/70 border border-white/[0.06] shadow-lg shadow-black/20'
            : 'bg-transparent border border-transparent'
        }`}
      >
        {/* Logo */}
        <a href="#hero" onClick={(e) => handleNav(e, '#hero')} className="flex items-center gap-2.5">
          <div className="relative w-8 h-8 rounded-lg bg-mint flex items-center justify-center">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#0a0a0a" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
              <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"/>
              <polyline points="22 4 12 14.01 9 11.01"/>
            </svg>
          </div>
          <span className="font-heading text-2xl font-bold text-white tracking-tight">Markify</span>
        </a>

        {/* Desktop Links */}
        <div className="hidden md:flex items-center gap-8">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={(e) => handleNav(e, link.href)}
              className="text-base font-medium text-neutral-400 hover:text-mint transition-colors duration-300"
            >
              {link.label}
            </a>
          ))}
        </div>

        {/* CTA + Mobile Toggle */}
        <div className="flex items-center gap-3">
          <a
            href="https://amaan-markify-ai.streamlit.app/"
            target="_blank"
            rel="noopener noreferrer"
            className="hidden sm:inline-flex items-center gap-2 bg-mint text-night text-xs font-semibold px-4 py-2.5 rounded-xl hover:bg-mint-dark transition-all duration-300"
          >
            Start AI Attendance
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
              <path d="M9 5l7 7-7 7"/>
            </svg>
          </a>
          <button
            onClick={() => setMobileOpen(true)}
            className="md:hidden w-9 h-9 flex items-center justify-center rounded-lg hover:bg-white/5 transition-colors"
            aria-label="Open menu"
          >
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
              <line x1="3" y1="6" x2="21" y2="6"/>
              <line x1="3" y1="12" x2="21" y2="12"/>
              <line x1="3" y1="18" x2="21" y2="18"/>
            </svg>
          </button>
        </div>
      </nav>

      {/* Mobile Drawer */}
      <div
        className={`fixed inset-0 z-[100] ${mobileOpen ? 'visible' : 'invisible'}`}
        onClick={() => setMobileOpen(false)}
      >
        <div className={`absolute inset-0 bg-black/50 transition-opacity duration-300 ${mobileOpen ? 'opacity-100' : 'opacity-0'}`} />
        <div
          className={`mobile-drawer ${mobileOpen ? 'open' : ''} absolute right-0 top-0 h-full w-72 bg-night-elevated border-l border-night-border p-8 flex flex-col`}
          onClick={(e) => e.stopPropagation()}
        >
          <div className="flex items-center justify-between mb-10">
            <span className="font-heading font-bold text-white text-lg">Menu</span>
            <button
              onClick={() => setMobileOpen(false)}
              className="w-9 h-9 flex items-center justify-center rounded-lg hover:bg-white/5 transition-colors"
              aria-label="Close menu"
            >
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
                <line x1="18" y1="6" x2="6" y2="18"/>
                <line x1="6" y1="6" x2="18" y2="18"/>
              </svg>
            </button>
          </div>
          <div className="flex flex-col gap-1">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={(e) => handleNav(e, link.href)}
                className="text-base font-medium text-neutral-400 hover:text-mint hover:bg-white/[0.03] px-4 py-3 rounded-xl transition-colors"
              >
                {link.label}
              </a>
            ))}
          </div>
          <a
            href="https://amaan-markify-ai.streamlit.app/"
            target="_blank"
            rel="noopener noreferrer"
            className="mt-8 inline-flex items-center justify-center gap-2 bg-mint text-night text-sm font-semibold px-5 py-3 rounded-xl"
          >
            Start AI Attendance
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
              <path d="M9 5l7 7-7 7"/>
            </svg>
          </a>
        </div>
      </div>
    </>
  )
}

export default Navbar
