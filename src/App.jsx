import { useEffect } from 'react'
import Lenis from 'lenis'
import Navbar from './components/Navbar'
import HeroSection from './components/HeroSection'
import TrustStrip from './components/TrustStrip'
import FeatureSection from './components/FeatureSection'
import StatsSection from './components/StatsSection'
import WorkflowSection from './components/WorkflowSection'
import TechSection from './components/TechSection'
import CtaSection from './components/CtaSection'
import Footer from './components/Footer'

function App() {
  useEffect(() => {
    const lenis = new Lenis({
      duration: 1.2,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
    })

    function raf(time) {
      lenis.raf(time)
      requestAnimationFrame(raf)
    }

    requestAnimationFrame(raf)

    return () => lenis.destroy()
  }, [])

  return (
    <>
      <Navbar />
      <HeroSection />
      <TrustStrip />
      <FeatureSection />
      <StatsSection />
      <WorkflowSection />
      <TechSection />
      <CtaSection />
      <Footer />
    </>
  )
}

export default App
