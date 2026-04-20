import useCountUp from '../hooks/useCountUp'
import useScrollReveal from '../hooks/useScrollReveal'

const StatItem = ({ value, suffix, label, decimals = 0 }) => {
  const { count, ref } = useCountUp(value, 2200)

  return (
    <div
      ref={ref}
      className="flex flex-col items-center text-center px-6 py-8 rounded-2xl border border-night-border hover:border-mint/20 transition-colors duration-400 bg-night-soft hover:bg-[#101010]"
    >
      <div className="font-heading text-4xl md:text-5xl font-bold text-white mb-2">
        {decimals > 0 ? (count / Math.pow(10, decimals)).toFixed(decimals) : count}
        <span className="text-mint">{suffix}</span>
      </div>
      <span className="text-sm font-medium text-neutral-500">{label}</span>
    </div>
  )
}

const StatsSection = () => {
  const sectionRef = useScrollReveal({})

  const stats = [
    { value: 99, suffix: '%', label: 'Face Recognition Accuracy' },
    { value: 95, suffix: '%', label: 'Voice Match Accuracy' },
    { value: 3, suffix: 's', label: 'Average Processing Time', decimals: 0 },
    { value: 2400, suffix: '+', label: 'Active Educators' },
  ]

  return (
    <section className="bg-night dot-pattern py-24 md:py-32 border-b border-night-border">
      <div
        ref={sectionRef}
        className="max-w-5xl mx-auto px-5 md:px-8"
      >
        <div className="text-center mb-14">
          <span className="text-xs font-semibold text-mint uppercase tracking-[0.2em] mb-4 block">Real-Time Metrics</span>
          <h2 className="font-heading text-3xl md:text-4xl font-bold text-white mb-4">
            Performance That <span className="text-mint">Speaks</span> For Itself
          </h2>
          <p className="text-neutral-500 text-base max-w-lg mx-auto">
            Every metric is measured live. No estimates, no projections — just results.
          </p>
        </div>
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          {stats.map((stat) => (
            <StatItem key={stat.label} {...stat} />
          ))}
        </div>
      </div>
    </section>
  )
}

export default StatsSection
