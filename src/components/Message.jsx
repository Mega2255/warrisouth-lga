import React from 'react'
import { Quote } from 'lucide-react'

export default function Message() {
  return (
    <section id="message" className="py-24 bg-white">
      <div className="max-w-6xl mx-auto px-6 lg:px-8">
        <div className="grid md:grid-cols-5 gap-12 items-start">

          {/* Left: Chairman photo placeholder + title */}
          <div className="md:col-span-2 flex flex-col items-center md:items-start gap-6">
            {/* Photo placeholder — swap with <img> when ready */}
            <div className="w-48 h-56 rounded-lg bg-forest-100 border-4 border-gold-400 shadow-lg flex flex-col items-center justify-center overflow-hidden">
              <div className="w-20 h-20 rounded-full bg-forest-200 mb-3 flex items-center justify-center">
                <svg viewBox="0 0 40 40" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-14 h-14 text-forest-400">
                  <circle cx="20" cy="14" r="8" fill="currentColor" fillOpacity="0.4"/>
                  <ellipse cx="20" cy="34" rx="13" ry="8" fill="currentColor" fillOpacity="0.25"/>
                </svg>
              </div>
              <p className="font-condensed text-xs text-forest-500 uppercase tracking-wide text-center px-2">Photo</p>
            </div>

            <div>
              <p className="font-display text-forest-900 text-lg font-semibold leading-snug">
                Hon. Agbateyiniro<br />Weyinmi Isaac
              </p>
              <p className="font-condensed text-gold-600 text-xs uppercase tracking-widest mt-1">
                Executive Chairman
              </p>
              <p className="font-body text-forest-600 text-xs mt-0.5">Warri South Local Government Area</p>
            </div>

            {/* Decorative bar */}
            <div className="hidden md:block w-12 h-1 bg-gold-400 rounded" />
          </div>

          {/* Right: Message */}
          <div className="md:col-span-3">
            <p className="section-label mb-3">Message from the Chairman</p>
            <h2 className="section-heading mb-8">
              A Commitment to <span className="italic text-forest-600">People First</span> Governance
            </h2>

            <div className="relative">
              <Quote size={48} className="absolute -top-3 -left-4 text-gold-200 opacity-60" />
              <div className="space-y-5 pl-4 border-l-2 border-gold-300 text-forest-700 leading-relaxed font-body">
                <p>
                  Warri South is not just a local government area — it is our home, our pride, and our shared responsibility.
                </p>
                <p>
                  When I took the oath of office, I made a commitment to serve with sincerity, transparency, and unwavering dedication to the people. My administration is driven by one clear focus: <strong className="text-forest-900">putting the people first</strong> in every decision we make.
                </p>
                <p>
                  From infrastructure renewal to youth empowerment, from educational support to healthcare interventions, we are working daily to ensure that governance is not distant — but visible and impactful in every community.
                </p>
                <p className="font-semibold text-forest-800">
                  Leadership is service. And service must be felt at the grassroots.
                </p>
                <p>
                  I invite you to stay informed, stay engaged, and continue building Warri South with us.
                </p>
              </div>
            </div>

            <div className="mt-8 flex items-center gap-4">
              <div className="w-10 h-10 rounded-full bg-forest-800 flex items-center justify-center">
                <span className="text-gold-400 font-display font-bold text-sm">W</span>
              </div>
              <div>
                <p className="font-condensed font-semibold text-forest-900 text-sm">Hon. Agbateyiniro Weyinmi Isaac</p>
                <p className="font-body text-forest-500 text-xs">Executive Chairman, Warri South LGA</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
