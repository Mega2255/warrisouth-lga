import React, { useState, useEffect } from 'react'
import { Menu, X, Globe } from 'lucide-react'

const navLinks = [
  { label: 'Home', href: '#hero' },
  { label: 'Message', href: '#message' },
  { label: 'Priorities', href: '#priorities' },
  { label: 'Projects', href: '#projects' },
  { label: 'News', href: '#news' },
  { label: 'Engage', href: '#engage' },
]

export default function Navbar() {
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const handler = () => setScrolled(window.scrollY > 40)
    window.addEventListener('scroll', handler)
    return () => window.removeEventListener('scroll', handler)
  }, [])

  return (
    <header className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${scrolled ? 'bg-forest-950 shadow-lg' : 'bg-forest-950/90 backdrop-blur-sm'}`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <a href="#hero" className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-full bg-gold-500 flex items-center justify-center flex-shrink-0">
              <Globe size={18} className="text-white" />
            </div>
            <div>
              <p className="font-display text-white text-sm font-semibold leading-tight">Hon. Weyinmi Isaac</p>
              <p className="font-body text-gold-400 text-[10px] uppercase tracking-widest leading-tight">Warri South LGA</p>
            </div>
          </a>

          {/* Desktop Nav */}
          <nav className="hidden md:flex items-center gap-6">
            {navLinks.map(l => (
              <a key={l.label} href={l.href}
                className="font-condensed text-sm font-medium tracking-wide text-white/80 hover:text-gold-400 transition-colors duration-150 uppercase">
                {l.label}
              </a>
            ))}
            <a href="https://www.facebook.com/share/1BLq6UAoG8/?mibextid=wwXIfr"
              target="_blank" rel="noopener noreferrer"
              className="ml-2 btn-primary !py-2 !px-4 !text-xs">
              Connect
            </a>
          </nav>

          {/* Mobile toggle */}
          <button onClick={() => setOpen(!open)} className="md:hidden text-white p-2">
            {open ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
      </div>

      {/* Mobile menu */}
      {open && (
        <div className="md:hidden bg-forest-950 border-t border-white/10 px-6 pb-6 pt-4 space-y-4">
          {navLinks.map(l => (
            <a key={l.label} href={l.href} onClick={() => setOpen(false)}
              className="block font-condensed uppercase tracking-wide text-white/80 hover:text-gold-400 py-1 text-sm">
              {l.label}
            </a>
          ))}
          <a href="https://www.facebook.com/share/1BLq6UAoG8/?mibextid=wwXIfr"
            target="_blank" rel="noopener noreferrer"
            className="btn-primary w-full justify-center mt-2">
            Connect on Facebook
          </a>
        </div>
      )}
    </header>
  )
}
