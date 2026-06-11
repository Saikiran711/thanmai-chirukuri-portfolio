import { useState, useEffect } from 'react'
import { useActiveSection, useScrollProgress } from '../hooks'
import { openEmail } from '../utils/whatsapp'
import { resume } from '../data/resume'

const LINKS = [
  { id: 'hero',       label: 'Home' },
  { id: 'about',      label: 'About' },
  { id: 'skills',     label: 'Skills' },
  { id: 'experience', label: 'Experience' },
  { id: 'projects',   label: 'Projects' },
  { id: 'education',  label: 'Education' },
  { id: 'contact',    label: 'Contact' },
]

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)
  const [isMobile, setIsMobile] = useState(window.innerWidth < 768)
  const active = useActiveSection(LINKS.map(l => l.id))
  const progress = useScrollProgress()

  useEffect(() => {
    const fn = () => setScrolled(window.scrollY > 50)
    window.addEventListener('scroll', fn, { passive: true })
    return () => window.removeEventListener('scroll', fn)
  }, [])

  useEffect(() => {
    const fn = () => {
      const mobile = window.innerWidth < 768
      setIsMobile(mobile)
      if (!mobile) setOpen(false)
    }
    window.addEventListener('resize', fn)
    return () => window.removeEventListener('resize', fn)
  }, [])

  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : ''
    return () => { document.body.style.overflow = '' }
  }, [open])

  const go = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' })
    setOpen(false)
  }

  return (
    <>
      <div id="progress-bar" style={{ width: `${progress}%` }} />

      <header style={{
        position: 'fixed', top: 0, left: 0, right: 0, zIndex: 1000,
        transition: 'all .4s ease',
        background: scrolled || open ? 'rgba(2,5,16,.96)' : 'transparent',
        backdropFilter: scrolled || open ? 'blur(28px) saturate(1.8)' : 'none',
        borderBottom: scrolled ? '1px solid rgba(0,229,200,.08)' : '1px solid transparent',
        padding: scrolled ? '8px 0' : '14px 0',
      }}>
        <div style={{
          maxWidth: 1200, margin: '0 auto',
          padding: '0 clamp(14px,4vw,28px)',
          display: 'flex', alignItems: 'center', justifyContent: 'space-between',
        }}>
          {/* Logo */}
          <button onClick={() => go('hero')} style={{ background: 'none', border: 'none', cursor: 'pointer', display: 'flex', alignItems: 'center', gap: 9 }}>
            <div style={{
              width: 34, height: 34, borderRadius: 10, display: 'flex', alignItems: 'center', justifyContent: 'center',
              background: 'linear-gradient(135deg, var(--teal), var(--violet))',
              fontFamily: 'Syne, sans-serif', fontWeight: 800, fontSize: 12, color: '#fff',
              boxShadow: '0 4px 14px rgba(0,229,200,.28)', flexShrink: 0,
            }}>CT</div>
            <span style={{ fontFamily: 'Syne, sans-serif', fontWeight: 700, fontSize: 14, color: '#e2e8f0', whiteSpace: 'nowrap' }}>Thanmai</span>
          </button>

          {/* Desktop nav — hidden on mobile */}
          {!isMobile && (
            <nav style={{ display: 'flex', alignItems: 'center', gap: 1 }}>
              {LINKS.map(l => (
                <button key={l.id} onClick={() => go(l.id)} style={{
                  background: active === l.id ? 'rgba(0,229,200,.09)' : 'none',
                  border: 'none', cursor: 'pointer',
                  padding: '6px 12px', borderRadius: 9,
                  fontFamily: 'Inter, sans-serif', fontWeight: 500, fontSize: 13,
                  color: active === l.id ? 'var(--teal)' : 'var(--muted)',
                  transition: 'all .2s ease',
                }}
                onMouseEnter={e => { if (active !== l.id) (e.currentTarget as HTMLButtonElement).style.color = '#e2e8f0' }}
                onMouseLeave={e => { if (active !== l.id) (e.currentTarget as HTMLButtonElement).style.color = 'var(--muted)' }}
                >{l.label}</button>
              ))}
            </nav>
          )}

          {/* Right side */}
          <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
            {/* Hire Me — always visible */}
            <a href="#" onClick={e => { e.preventDefault(); openEmail('Hiring Opportunity', `Hi ${resume.name}, I visited your portfolio and I'm interested in working together.`) }}
              style={{
                display: 'inline-flex', alignItems: 'center', gap: 5,
                padding: '7px 14px', borderRadius: 11, fontSize: 12, fontWeight: 600,
                background: 'rgba(0,229,200,.06)', border: '1px solid rgba(0,229,200,.22)',
                color: 'var(--teal)', textDecoration: 'none', transition: 'all .2s ease',
                whiteSpace: 'nowrap',
              }}
              onMouseEnter={e => (e.currentTarget as HTMLAnchorElement).style.borderColor = 'rgba(0,229,200,.55)'}
              onMouseLeave={e => (e.currentTarget as HTMLAnchorElement).style.borderColor = 'rgba(0,229,200,.22)'}
            >Hire Me ↗</a>

            {/* Hamburger — mobile only */}
            {isMobile && (
              <button
                onClick={() => setOpen(!open)}
                aria-label="Toggle menu"
                style={{
                  background: 'rgba(255,255,255,.04)', border: '1px solid rgba(255,255,255,.08)',
                  borderRadius: 9, cursor: 'pointer', padding: '8px 10px',
                  display: 'flex', flexDirection: 'column', gap: 5, zIndex: 110,
                }}
              >
                {[0, 1, 2].map(i => (
                  <span key={i} style={{
                    display: 'block', height: 2, width: 20,
                    background: open ? 'var(--teal)' : '#94a3b8',
                    borderRadius: 2, transition: 'all .3s',
                    transform: open
                      ? i === 0 ? 'rotate(45deg) translate(5px, 5px)'
                      : i === 2 ? 'rotate(-45deg) translate(5px, -5px)' : ''
                      : '',
                    opacity: open && i === 1 ? 0 : 1,
                  }} />
                ))}
              </button>
            )}
          </div>
        </div>

        {/* Mobile dropdown */}
        {open && isMobile && (
          <div className="mobile-menu-enter" style={{
            margin: '6px clamp(10px,3vw,16px)',
            borderRadius: 16, padding: '8px 0',
            background: 'rgba(6,10,24,.98)',
            border: '1px solid var(--border)',
            backdropFilter: 'blur(28px)',
          }}>
            {LINKS.map(l => (
              <button key={l.id} onClick={() => go(l.id)} style={{
                display: 'flex', width: '100%', alignItems: 'center', gap: 10,
                padding: '13px 20px', border: 'none', cursor: 'pointer',
                background: active === l.id ? 'rgba(0,229,200,.07)' : 'none',
                color: active === l.id ? 'var(--teal)' : '#94a3b8',
                fontFamily: 'Inter', fontWeight: 500, fontSize: 15,
                borderLeft: active === l.id ? '2px solid var(--teal)' : '2px solid transparent',
                transition: 'all .15s',
              }}>
                {active === l.id && (
                  <span style={{ width: 5, height: 5, borderRadius: '50%', background: 'var(--teal)', flexShrink: 0 }} />
                )}
                {l.label}
              </button>
            ))}
          </div>
        )}
      </header>
    </>
  )
}