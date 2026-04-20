const institutions = [
  'Stanford University',
  'MIT',
  'Tecnia Institute Of Advanced Studies',
  'Oxford',
  'University of Tokyo',
  'Berkeley',
  'Harvard',
  'ETH Zurich',
  'Carnegie Mellon',
  'Cambridge',
  'Imperial College',
]

const TrustStrip = () => {
  const doubled = [...institutions, ...institutions]

  return (
    <section className="relative bg-night border-t border-b border-night-border overflow-hidden py-5">
      <div className="absolute left-0 top-0 bottom-0 w-20 bg-gradient-to-r from-night to-transparent z-10" />
      <div className="absolute right-0 top-0 bottom-0 w-20 bg-gradient-to-l from-night to-transparent z-10" />
      <div className="marquee-track">
        {doubled.map((name, i) => (
          <div key={i} className="flex items-center gap-3 mx-8 shrink-0 group cursor-default">
            <div className="w-1.5 h-1.5 rounded-full bg-mint/40 group-hover:bg-mint transition-colors duration-300" />
            <span className="text-xs font-medium text-neutral-600 group-hover:text-neutral-400 transition-colors duration-300 uppercase tracking-widest whitespace-nowrap">
              {name}
            </span>
          </div>
        ))}
      </div>
    </section>
  )
}

export default TrustStrip
