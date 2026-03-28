import React from 'react'
import { MapPin, ArrowRight, Clock, CheckCircle2 } from 'lucide-react'

const projects = [
  {
    category: 'Roads',
    title: 'Major Road Rehabilitation — Warri Central',
    location: 'Warri Central District',
    status: 'Ongoing',
    statusColor: 'bg-amber-100 text-amber-700',
    desc: 'Comprehensive rehabilitation of key arterial roads improving transportation links across the district.',
    image: 'road',
  },
  {
    category: 'Facilities',
    title: 'Public Market Renovation & Upgrade',
    location: 'Warri South Market District',
    status: 'Completed',
    statusColor: 'bg-green-100 text-green-700',
    desc: 'Full renovation of community market facilities to improve sanitation, access, and trader welfare.',
    image: 'facility',
  },
  {
    category: 'Empowerment',
    title: 'Youth Skill Acquisition Programme',
    location: 'Multiple Communities',
    status: 'Ongoing',
    statusColor: 'bg-amber-100 text-amber-700',
    desc: 'Equipping young people with marketable skills in technology, trade, and creative industries.',
    image: 'youth',
  },
  {
    category: 'Infrastructure',
    title: 'Community Bridge Construction',
    location: 'Riverine Communities',
    status: 'Ongoing',
    statusColor: 'bg-amber-100 text-amber-700',
    desc: 'Building accessible bridges to connect riverside communities to schools, markets, and healthcare.',
    image: 'bridge',
  },
]

const imgColors = {
  road: 'from-slate-700 to-slate-900',
  facility: 'from-forest-700 to-forest-900',
  youth: 'from-blue-700 to-blue-900',
  bridge: 'from-stone-600 to-stone-900',
}

export default function Projects() {
  return (
    <section id="projects" className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-14">
          <div>
            <p className="section-label mb-3">Featured Projects</p>
            <h2 className="section-heading max-w-xl">
              Delivering <span className="text-gold-600">Tangible Results</span> Across Warri South
            </h2>
          </div>
          <a href="#" className="btn-ghost flex-shrink-0 self-start md:self-auto">
            View All Projects <ArrowRight size={15} />
          </a>
        </div>

        {/* Grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {projects.map((p, i) => (
            <div key={i} className="card group cursor-pointer overflow-hidden">
              {/* Image placeholder */}
              <div className={`h-36 bg-gradient-to-br ${imgColors[p.image]} relative flex items-center justify-center`}>
                <span className="font-condensed text-white/20 text-4xl font-bold uppercase">{p.category}</span>
                <div className="absolute top-3 right-3">
                  <span className={`font-condensed text-[10px] uppercase tracking-wide px-2 py-1 rounded-full font-semibold ${p.statusColor} flex items-center gap-1`}>
                    {p.status === 'Completed'
                      ? <CheckCircle2 size={10} />
                      : <Clock size={10} />}
                    {p.status}
                  </span>
                </div>
              </div>

              {/* Content */}
              <div className="p-4">
                <p className="font-condensed text-gold-600 text-[10px] uppercase tracking-widest mb-1">{p.category}</p>
                <h3 className="font-condensed font-semibold text-forest-900 text-sm leading-snug mb-2 group-hover:text-forest-600 transition-colors">{p.title}</h3>
                <p className="font-body text-forest-600 text-xs leading-relaxed mb-3 opacity-80">{p.desc}</p>
                <div className="flex items-center gap-1 text-forest-400">
                  <MapPin size={11} />
                  <span className="font-body text-[10px]">{p.location}</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
