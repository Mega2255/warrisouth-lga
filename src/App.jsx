import React from 'react'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import Message from './components/Message'
import Priorities from './components/Priorities'
import Impact from './components/Impact'
import Projects from './components/Projects'
import News from './components/News'
import Engage from './components/Engage'
import Vision from './components/Vision'
import Footer from './components/Footer'

export default function App() {
  return (
    <div className="min-h-screen">
      <Navbar />
      <main>
        <Hero />
        <Message />
        <Priorities />
        <Impact />
        <Projects />
        <News />
        <Engage />
        <Vision />
      </main>
      <Footer />
    </div>
  )
}
