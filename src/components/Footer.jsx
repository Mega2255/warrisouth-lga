import React from 'react'
import { Globe, Facebook, Mail, Phone } from 'lucide-react'

export default function Footer() {
  return (
    <footer className="bg-forest-950 border-t border-white/10 py-12">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="grid md:grid-cols-3 gap-10 mb-10">
          {/* Brand */}
          <div>
            <div className="flex items-center gap-3 mb-4">
              <div className="w-9 h-9 rounded-full bg-gold-500 flex items-center justify-center">
                <Globe size={17} className="text-white" />
              </div>
              <div>
                <p className="font-display text-white text-sm font-semibold">Hon. Weyinmi Isaac</p>
                <p className="font-body text-gold-400 text-[10px] uppercase tracking-widest">Warri South LGA</p>
              </div>
            </div>
            <p className="font-body text-white/40 text-sm leading-relaxed max-w-xs">
              Office of the Executive Chairman, Warri South Local Government Area — serving with purpose and integrity.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <p className="font-condensed text-gold-400 text-xs uppercase tracking-widest mb-4">Quick Links</p>
            <ul className="space-y-2">
              {['Home', 'Message', 'Priorities', 'Projects', 'News', 'Engage'].map(l => (
                <li key={l}>
                  <a href={`#${l.toLowerCase()}`}
                    className="font-body text-white/50 hover:text-gold-400 text-sm transition-colors">
                    {l}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <p className="font-condensed text-gold-400 text-xs uppercase tracking-widest mb-4">Connect</p>
            <ul className="space-y-3">
              <li>
                <a href="https://www.facebook.com/share/1BLq6UAoG8/?mibextid=wwXIfr"
                  target="_blank" rel="noopener noreferrer"
                  className="flex items-center gap-2 text-white/50 hover:text-gold-400 transition-colors text-sm font-body">
                  <Facebook size={15} /> Facebook Page
                </a>
              </li>
              <li className="flex items-center gap-2 text-white/50 text-sm font-body">
                <Mail size={15} /> info@warrisouthlga.gov.ng
              </li>
              <li className="flex items-center gap-2 text-white/50 text-sm font-body">
                <Phone size={15} /> Warri South LGA Secretariat
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-white/10 pt-6 flex flex-col md:flex-row justify-between items-center gap-3">
          <p className="font-body text-white/30 text-xs">
            © {new Date().getFullYear()} Office of Hon. Agbateyiniro Weyinmi Isaac. All rights reserved.
          </p>
          <p className="font-body text-white/20 text-xs">
            Executive Chairman · Warri South Local Government Area · Delta State, Nigeria
          </p>
        </div>
      </div>
    </footer>
  )
}
