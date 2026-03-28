import React from 'react'
import { Calendar, ArrowRight, Tag } from 'lucide-react'

const news = [
  {
    tag: 'Press Release',
    tagColor: 'bg-forest-100 text-forest-700',
    date: 'March 2025',
    title: 'Chairman Launches Phase II of Road Rehabilitation Programme',
    excerpt: 'The Executive Chairman announces the commencement of the second phase of the comprehensive road rehabilitation programme covering additional communities across Warri South.',
  },
  {
    tag: 'Public Notice',
    tagColor: 'bg-blue-100 text-blue-700',
    date: 'February 2025',
    title: 'Community Engagement Forum — All Residents Invited',
    excerpt: "Residents of Warri South are invited to participate in the upcoming community engagement forum to share feedback and development priorities with the Chairman's office.",
  },
  {
    tag: 'Announcement',
    tagColor: 'bg-gold-300/50 text-gold-700',
    date: 'January 2025',
    title: 'Youth Empowerment Programme Enrolment Now Open',
    excerpt: 'Applications are now open for the 2025 Youth Skill Acquisition and Empowerment Programme. Over 500 slots available across multiple vocational and tech tracks.',
  },
]

export default function News() {
  return (
    <section id="news" className="py-24 bg-stone-50">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-14">
          <div>
            <p className="section-label mb-3">News & Official Updates</p>
            <h2 className="section-heading max-w-xl">
              Stay Informed with <span className="text-gold-600">Verified News</span>
            </h2>
            <p className="mt-3 font-body text-forest-600 text-sm max-w-md">
              Verified announcements, press releases, public notices, and event coverage from the Chairman's office.
            </p>
          </div>
          <a href="#" className="btn-ghost flex-shrink-0 self-start md:self-auto">
            View All Updates <ArrowRight size={15} />
          </a>
        </div>

        {/* Cards */}
        <div className="grid md:grid-cols-3 gap-6">
          {news.map((n, i) => (
            <article key={i} className="card p-6 group cursor-pointer hover:-translate-y-0.5 transition-transform duration-200">
              <div className="flex items-center justify-between mb-4">
                <span className={`font-condensed text-[10px] uppercase tracking-widest px-2 py-1 rounded-full font-semibold flex items-center gap-1 ${n.tagColor}`}>
                  <Tag size={9} /> {n.tag}
                </span>
                <span className="font-body text-forest-400 text-xs flex items-center gap-1">
                  <Calendar size={11} /> {n.date}
                </span>
              </div>
              <h3 className="font-condensed font-semibold text-forest-900 text-base leading-snug mb-3 group-hover:text-forest-600 transition-colors">
                {n.title}
              </h3>
              <p className="font-body text-forest-600 text-sm leading-relaxed opacity-80 mb-5">{n.excerpt}</p>
              <a href="#" className="inline-flex items-center gap-1 font-condensed text-xs font-semibold text-gold-600 hover:text-gold-700 uppercase tracking-wide">
                Read more <ArrowRight size={12} />
              </a>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}