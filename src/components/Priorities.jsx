import React from 'react'
import { Construction, Users, BookOpen, HeartPulse, Scale } from 'lucide-react'

const priorities = [
  {
    icon: Construction,
    color: 'bg-amber-50 text-amber-700 border-amber-200',
    iconBg: 'bg-amber-100',
    title: 'Infrastructure & Urban Renewal',
    desc: 'Rehabilitating roads, improving drainage systems, upgrading public facilities, construction of accessible community bridges, and enhancing environmental sanitation.',
  },
  {
    icon: Users,
    color: 'bg-blue-50 text-blue-700 border-blue-200',
    iconBg: 'bg-blue-100',
    title: 'Youth & Women Empowerment',
    desc: 'Skill acquisition programs, entrepreneurship support, and community-based empowerment initiatives that lift lives and unlock potential.',
  },
  {
    icon: BookOpen,
    color: 'bg-purple-50 text-purple-700 border-purple-200',
    iconBg: 'bg-purple-100',
    title: 'Education Development',
    desc: 'Supporting public schools, improving learning environments, and investing in our future leaders through quality, accessible education.',
  },
  {
    icon: HeartPulse,
    color: 'bg-rose-50 text-rose-700 border-rose-200',
    iconBg: 'bg-rose-100',
    title: 'Healthcare & Community Welfare',
    desc: 'Strengthening primary healthcare systems and promoting holistic community wellbeing for every resident of Warri South.',
  },
  {
    icon: Scale,
    color: 'bg-forest-50 text-forest-700 border-forest-200',
    iconBg: 'bg-forest-100',
    title: 'Transparent & Accountable Governance',
    desc: 'Open communication, structured reporting, and accessible leadership that brings governance closer to the people.',
  },
]

export default function Priorities() {
  return (
    <section id="priorities" className="py-24 bg-stone-50">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-16">
          <p className="section-label mb-3">Our Governance Priorities</p>
          <h2 className="section-heading max-w-2xl mx-auto">
            Five Pillars Shaping a <span className="text-gold-600">Better Warri South</span>
          </h2>
        </div>

        {/* Cards grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {priorities.map((p, i) => {
            const Icon = p.icon
            return (
              <div key={i}
                className={`card p-6 border ${p.color} hover:-translate-y-1 transition-transform duration-200`}>
                <div className={`w-11 h-11 rounded-lg ${p.iconBg} flex items-center justify-center mb-5`}>
                  <Icon size={22} />
                </div>
                <h3 className="font-condensed font-semibold text-base mb-3 leading-snug">{p.title}</h3>
                <p className="font-body text-sm text-current opacity-80 leading-relaxed">{p.desc}</p>
              </div>
            )
          })}

          {/* Empty slot — CTA card */}
          <div className="card p-6 bg-forest-900 border-forest-800 flex flex-col justify-between">
            <div>
              <p className="font-condensed text-gold-400 text-xs uppercase tracking-widest mb-3">Join Us</p>
              <h3 className="font-display text-white text-xl leading-snug mb-4">
                Building Warri South Together
              </h3>
              <p className="font-body text-white/60 text-sm leading-relaxed">
                These priorities reflect the will of the people. Stay engaged and see the change.
              </p>
            </div>
            <a href="#engage"
              className="mt-6 btn-primary justify-center text-sm">
              Get Involved
            </a>
          </div>
        </div>
      </div>
    </section>
  )
}
