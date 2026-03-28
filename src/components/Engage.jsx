import React from 'react'
import { MessageSquare, Lightbulb, CalendarCheck, ClipboardList } from 'lucide-react'

const actions = [
  {
    icon: MessageSquare,
    label: 'Submit Feedback',
    desc: 'Share your thoughts on ongoing projects and governance.',
    color: 'bg-forest-50 border-forest-200 text-forest-700 hover:bg-forest-100',
    iconBg: 'bg-forest-100',
  },
  {
    icon: Lightbulb,
    label: 'Suggest a Project',
    desc: 'Propose a development idea for your community.',
    color: 'bg-gold-50 border-gold-200 text-gold-800 hover:bg-gold-100',
    iconBg: 'bg-gold-100',
  },
  {
    icon: CalendarCheck,
    label: 'Book an Appointment',
    desc: "Schedule a meeting with the Chairman's office.",
    color: 'bg-blue-50 border-blue-200 text-blue-700 hover:bg-blue-100',
    iconBg: 'bg-blue-100',
  },
  {
    icon: ClipboardList,
    label: 'Community Survey',
    desc: 'Participate in shaping our development priorities.',
    color: 'bg-purple-50 border-purple-200 text-purple-700 hover:bg-purple-100',
    iconBg: 'bg-purple-100',
  },
]

export default function Engage() {
  return (
    <section id="engage" className="py-24 bg-white">
      <div className="max-w-5xl mx-auto px-6 lg:px-8 text-center">
        <p className="section-label mb-3">Community Engagement Hub</p>
        <h2 className="section-heading mb-4">
          Your Voice <span className="text-gold-600">Matters</span>
        </h2>
        <p className="font-body text-forest-600 text-base max-w-xl mx-auto mb-14 leading-relaxed">
          We encourage residents to participate in shaping our development priorities.
          Every idea, every concern, every voice counts in Warri South.
        </p>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {actions.map((a, i) => {
            const Icon = a.icon
            return (
              <button
                key={i}
                className={`border rounded-lg p-6 text-left cursor-pointer transition-all duration-200 ${a.color} group hover:-translate-y-0.5`}
              >
                <div className={`w-10 h-10 rounded-lg ${a.iconBg} flex items-center justify-center mb-4`}>
                  <Icon size={20} />
                </div>
                <h3 className="font-condensed font-semibold text-sm mb-2">{a.label}</h3>
                <p className="font-body text-xs leading-relaxed opacity-70">{a.desc}</p>
              </button>
            )
          })}
        </div>

        {/* Facebook CTA */}
        <div className="mt-14 bg-forest-900 rounded-xl p-8 text-center">
          <p className="font-condensed text-gold-400 uppercase tracking-widest text-xs mb-3">Stay Connected</p>
          <h3 className="font-display text-white text-2xl mb-4">Join the Conversation on Facebook</h3>
          <p className="font-body text-white/60 text-sm mb-6 max-w-md mx-auto">
            Follow the official Facebook page for real-time updates, photos, community announcements, and live coverage of programmes.
          </p>
          <a href="https://www.facebook.com/share/1BLq6UAoG8/?mibextid=wwXIfr" target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 bg-[#1877F2] hover:bg-[#1565D8] text-white font-condensed font-semibold uppercase tracking-wide text-sm px-8 py-3 rounded-sm transition-colors duration-200 shadow-md">
            <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className="w-4 h-4">
              <path d="M24 12.073C24 5.4 18.627 0 12 0S0 5.4 0 12.073C0 18.1 4.388 23.094 10.125 24v-8.437H7.078v-3.49h3.047V9.41c0-3.025 1.792-4.697 4.533-4.697 1.312 0 2.686.236 2.686.236v2.97h-1.513c-1.491 0-1.956.93-1.956 1.886v2.267h3.328l-.532 3.49h-2.796V24C19.612 23.094 24 18.1 24 12.073z" />
            </svg>
            Follow on Facebook
          </a>
        </div>
      </div>
    </section>
  )
}