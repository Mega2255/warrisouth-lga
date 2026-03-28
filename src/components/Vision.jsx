import React from 'react'
import { Star } from 'lucide-react'

export default function Vision() {
  return (
    <section className="py-24 bg-gradient-to-br from-forest-950 via-forest-900 to-forest-800 relative overflow-hidden">
      {/* Decorative */}
      <div className="absolute inset-0 opacity-[0.04]"
        style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg width='80' height='80' viewBox='0 0 80 80' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='%23ffffff' fill-opacity='1' fill-rule='evenodd'%3E%3Ccircle cx='40' cy='40' r='1.5'/%3E%3C/g%3E%3C/svg%3E")`,
        }}
      />
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-px h-24 bg-gradient-to-b from-gold-400/60 to-transparent" />

      <div className="relative max-w-4xl mx-auto px-6 text-center">
        <div className="flex items-center justify-center mb-6">
          <Star className="text-gold-400 fill-gold-400" size={20} />
          <span className="mx-3 font-condensed text-gold-400 uppercase tracking-[0.2em] text-xs">Vision Statement</span>
          <Star className="text-gold-400 fill-gold-400" size={20} />
        </div>

        <h2 className="font-display text-4xl md:text-5xl text-white mb-8 leading-tight">
          A Greater <span className="text-gold-400">Warri South</span>
        </h2>

        <div className="w-16 h-0.5 bg-gold-400 mx-auto mb-10" />

        <blockquote className="font-display text-xl md:text-2xl italic text-white/80 leading-relaxed mb-10 max-w-3xl mx-auto">
          "To build a local government that is progressive, inclusive, and responsive — where development is measurable and governance is accountable."
        </blockquote>

        <p className="font-body text-white/50 text-base max-w-xl mx-auto leading-relaxed">
          Together, we will continue to strengthen our communities and secure a better future for the next generation of Warri South.
        </p>

        <div className="mt-12 flex flex-wrap items-center justify-center gap-4">
          <a href="#engage" className="btn-primary">Join the Movement</a>
          <a href="https://www.facebook.com/share/1BLq6UAoG8/?mibextid=wwXIfr"
            target="_blank" rel="noopener noreferrer"
            className="btn-outline">Follow on Facebook</a>
        </div>
      </div>
    </section>
  )
}
