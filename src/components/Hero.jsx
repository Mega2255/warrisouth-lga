import React from 'react'
import { ChevronDown, FolderOpen, MessageCircle, Bell } from 'lucide-react'

export default function Hero() {
  return (
    <section id="hero" className="relative min-h-screen flex items-center justify-center overflow-hidden bg-forest-950">
      {/* Background pattern */}
      <div className="absolute inset-0 opacity-[0.06]"
        style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23ffffff' fill-opacity='1'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`,
        }}
      />

      {/* Green diagonal accent */}
      <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-forest-900/60 to-transparent" />

      {/* Gold left bar */}
      <div className="absolute left-0 top-24 bottom-0 w-1 bg-gradient-to-b from-gold-500 via-gold-400 to-transparent opacity-70" />

      <div className="relative z-10 max-w-5xl mx-auto px-6 text-center py-32">
        {/* Badge */}
        <div className="inline-flex items-center gap-2 bg-gold-500/20 border border-gold-500/40 rounded-full px-4 py-1.5 mb-8">
          <span className="w-2 h-2 rounded-full bg-gold-400 animate-pulse" />
          <span className="font-condensed text-gold-300 text-xs uppercase tracking-widest">
            Office of the Executive Chairman · Warri South LGA
          </span>
        </div>

        {/* Headline */}
        <h1 className="font-display text-4xl md:text-6xl lg:text-7xl text-white leading-tight mb-6">
          Serving Warri South<br />
          <span className="text-gold-400">With Purpose.</span>
          <br />
          <span className="italic font-normal text-white/80 text-3xl md:text-5xl lg:text-6xl">
            Delivering Results With Integrity.
          </span>
        </h1>

        {/* Sub-headline */}
        <p className="font-body text-white/70 text-lg md:text-xl max-w-2xl mx-auto leading-relaxed mb-12">
          Together, we are building stronger communities, empowering our people,
          and laying foundations for sustainable development across Warri South.
        </p>

        {/* CTA Buttons */}
        <div className="flex flex-wrap items-center justify-center gap-4">
          <a href="#projects" className="btn-primary gap-2 text-sm px-7 py-3">
            <FolderOpen size={16} /> Explore Our Projects
          </a>
          <a href="#engage" className="btn-outline gap-2 text-sm px-7 py-3">
            <MessageCircle size={16} /> Engage With the Chairman
          </a>
          <a href="#news" className="btn-outline gap-2 text-sm px-7 py-3">
            <Bell size={16} /> Latest Updates
          </a>
        </div>

        {/* Scroll cue */}
        <div className="mt-20 flex justify-center">
          <a href="#message" className="flex flex-col items-center gap-2 text-white/40 hover:text-gold-400 transition-colors group">
            <span className="font-condensed text-xs uppercase tracking-widest">Scroll</span>
            <ChevronDown size={18} className="animate-bounce" />
          </a>
        </div>
      </div>
    </section>
  )
}
