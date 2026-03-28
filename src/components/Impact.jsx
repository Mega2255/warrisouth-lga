import React, { useEffect, useRef, useState } from 'react'
import { MapPin, CheckCircle, Loader, Users, Handshake } from 'lucide-react'

const stats = [
  { icon: MapPin,       label: 'Communities Reached',          value: 48,  suffix: '+' },
  { icon: CheckCircle,  label: 'Projects Completed',           value: 30,  suffix: '+' },
  { icon: Loader,       label: 'Ongoing Development Projects', value: 15,  suffix: ''  },
  { icon: Users,        label: 'Youth Beneficiaries',          value: 2000, suffix: '+' },
  { icon: Handshake,    label: 'Community Engagements',        value: 60,  suffix: '+' },
]

function Counter({ target, suffix }) {
  const [count, setCount] = useState(0)
  const ref = useRef(null)
  const started = useRef(false)

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !started.current) {
          started.current = true
          const duration = 1800
          const step = target / (duration / 16)
          let current = 0
          const timer = setInterval(() => {
            current = Math.min(current + step, target)
            setCount(Math.floor(current))
            if (current >= target) clearInterval(timer)
          }, 16)
        }
      },
      { threshold: 0.3 }
    )
    if (ref.current) observer.observe(ref.current)
    return () => observer.disconnect()
  }, [target])

  return (
    <span ref={ref} className="font-display text-4xl font-bold text-white">
      {count.toLocaleString()}{suffix}
    </span>
  )
}

export default function Impact() {
  return (
    <section className="py-24 bg-forest-900 relative overflow-hidden">
      {/* Decorative circles */}
      <div className="absolute -top-20 -right-20 w-72 h-72 rounded-full bg-gold-500/5 pointer-events-none" />
      <div className="absolute -bottom-16 -left-16 w-56 h-56 rounded-full bg-gold-500/5 pointer-events-none" />

      <div className="relative max-w-7xl mx-auto px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-16">
          <p className="font-condensed text-gold-400 uppercase tracking-widest text-xs mb-3">Impact at a Glance</p>
          <h2 className="font-display text-3xl md:text-4xl text-white leading-tight">
            Measuring What <span className="text-gold-400">Matters</span>
          </h2>
          <p className="mt-4 text-white/50 font-body text-sm max-w-xl mx-auto">
            These numbers grow as our administration progresses. Real results, real communities.
          </p>
        </div>

        {/* Stats grid */}
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-6">
          {stats.map((s, i) => {
            const Icon = s.icon
            return (
              <div key={i}
                className="bg-white/5 border border-white/10 rounded-lg p-6 text-center hover:bg-white/10 transition-colors duration-200">
                <div className="w-10 h-10 rounded-full bg-gold-500/20 flex items-center justify-center mx-auto mb-4">
                  <Icon size={18} className="text-gold-400" />
                </div>
                <Counter target={s.value} suffix={s.suffix} />
                <p className="mt-2 font-body text-white/50 text-xs leading-snug">{s.label}</p>
              </div>
            )
          })}
        </div>

        <p className="text-center mt-8 text-white/30 text-xs font-body italic">
          * Figures are updated as programmes are delivered and verified.
        </p>
      </div>
    </section>
  )
}
