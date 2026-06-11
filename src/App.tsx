import { useEffect, useState } from 'react'
import { useMouse } from './hooks'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import About from './components/About'
import Skills from './components/Skills'
import Experience from './components/Experience'
import Projects from './components/Projects'
import Education from './components/Education'
import Contact from './components/Contact'
import { ChatWidget } from './components/Chatbot'

export default function App() {
  const mouse = useMouse()
  const [chatOpen, setChatOpen] = useState(false)

  useEffect(() => {
    const el = document.getElementById('cursor-glow')
    if (el) {
      el.style.left = mouse.x + 'px'
      el.style.top  = mouse.y + 'px'
    }
  }, [mouse])

  return (
    <div style={{ background: 'var(--ink)', minHeight: '100svh', position: 'relative', overflowX: 'hidden' }}>
      <div id="cursor-glow" />
      <Navbar />
      <main style={{ position: 'relative', zIndex: 2 }}>
        <Hero />
        <About />
        <Skills />
        <Experience />
        <Projects />
        <Education />
        <Contact />
      </main>
      <ChatWidget
        isOpen={chatOpen}
        onOpen={() => setChatOpen(true)}
        onClose={() => setChatOpen(false)}
      />
    </div>
  )
}