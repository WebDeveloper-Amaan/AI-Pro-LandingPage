import { useEffect, useRef } from 'react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

const useScrollReveal = (options = {}) => {
  const ref = useRef(null)

  useEffect(() => {
    const el = ref.current
    if (!el) return

    const from = options.from || { y: 40, opacity: 0 }
    const to = options.to || { y: 0, opacity: 1 }
    const delay = options.delay || 0
    const duration = options.duration || 0.8
    const stagger = options.stagger || 0

    const ctx = gsap.context(() => {
      gsap.from(el, {
        ...from,
        duration,
        delay,
        stagger,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: el,
          start: options.start || 'top 85%',
          toggleActions: 'play none none none',
          ...options.scrollTrigger,
        },
      })
    })

    return () => ctx.revert()
  }, [])

  return ref
}

export default useScrollReveal
