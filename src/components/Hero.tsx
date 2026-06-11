import { useEffect, useRef } from 'react'
import { resume } from '../data/resume'
import { useMouse } from '../hooks'

export default function Hero() {
  const mouse = useMouse()
  const heroRef = useRef<HTMLElement>(null)

  const go = (id: string) => document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' })

  const bx = typeof window !== 'undefined' ? (mouse.x / window.innerWidth - 0.5) * 28 : 0
  const by = typeof window !== 'undefined' ? (mouse.y / window.innerHeight - 0.5) * 28 : 0

  return (
    <section id="hero" ref={heroRef} style={{
      position: 'relative', minHeight: '100vh', display: 'flex', flexDirection: 'column',
      alignItems: 'center', justifyContent: 'center', overflow: 'hidden', background: 'var(--ink)',
    }}>
      {/* Ambient blobs */}
      <div style={{
        position: 'absolute', width: 'min(700px, 90vw)', height: 'min(700px, 90vw)', borderRadius: '50%', opacity: .2,
        background: 'radial-gradient(circle, #00e5c8 0%, #7c6df0 40%, transparent 70%)',
        top: '0%', left: '-10%', filter: 'blur(90px)',
        transform: `translate(${bx * 0.6}px, ${by * 0.6}px)`,
        transition: 'transform .35s ease',
      }} className="animate-morph" />
      <div style={{
        position: 'absolute', width: 'min(550px, 80vw)', height: 'min(550px, 80vw)', borderRadius: '50%', opacity: .14,
        background: 'radial-gradient(circle, #ff6b9d 0%, #7c6df0 40%, transparent 70%)',
        bottom: '-5%', right: '-8%', filter: 'blur(90px)',
        transform: `translate(${-bx * 0.4}px, ${-by * 0.4}px)`,
        transition: 'transform .35s ease',
        animationDelay: '3s',
      }} className="animate-morph" />
      <div style={{
        position: 'absolute', width: 'min(400px, 70vw)', height: 'min(400px, 70vw)', borderRadius: '50%', opacity: .1,
        background: 'radial-gradient(circle, #f59e0b 0%, transparent 70%)',
        top: '30%', right: '10%', filter: 'blur(80px)',
        animationDelay: '6s',
      }} className="animate-morph" />

      {/* Grid lines */}
      <div style={{
        position: 'absolute', inset: 0, opacity: .45,
        backgroundImage: 'linear-gradient(rgba(0,229,200,.03) 1px, transparent 1px), linear-gradient(90deg, rgba(0,229,200,.03) 1px, transparent 1px)',
        backgroundSize: '64px 64px',
      }} />

      {/* Rotating rings — hidden on small mobile for perf */}
      <div className="hidden sm:block animate-spin-slow" style={{
        position: 'absolute', width: 'min(860px, 130vw)', height: 'min(860px, 130vw)', borderRadius: '50%',
        border: '1px solid rgba(0,229,200,.05)',
        top: '50%', left: '50%', transform: 'translate(-50%, -50%)',
      }} />
      <div className="hidden sm:block animate-spin-rev" style={{
        position: 'absolute', width: 'min(600px, 95vw)', height: 'min(600px, 95vw)', borderRadius: '50%',
        border: '1px solid rgba(124,109,240,.05)',
        top: '50%', left: '50%', transform: 'translate(-50%, -50%)',
      }} />

      {/* Content */}
      <div style={{ position: 'relative', zIndex: 10, maxWidth: 860, margin: '0 auto', padding: '80px 24px 0', textAlign: 'center', width: '100%' }}>

        {/* Status badge */}
        <div className="animate-fade-up" style={{
          display: 'inline-flex', alignItems: 'center', gap: 8,
          padding: '6px 18px', borderRadius: 99,
          background: 'rgba(0,229,200,.06)', border: '1px solid rgba(0,229,200,.2)',
          marginBottom: 28,
        }}>
          <span style={{ width: 7, height: 7, borderRadius: '50%', background: 'var(--teal)', boxShadow: '0 0 10px var(--teal)', display: 'inline-block' }} className="animate-glow" />
          <span style={{ fontFamily: 'JetBrains Mono', fontSize: 10, color: 'var(--teal)', letterSpacing: '.12em' }}>AVAILABLE FOR OPPORTUNITIES</span>
        </div>

        {/* Name */}
        <h1 className="animate-fade-up d-100" style={{
          fontFamily: 'Syne, sans-serif', fontWeight: 800, lineHeight: 1.05, marginBottom: 16,
          fontSize: 'clamp(2.4rem, 9vw, 5.8rem)',
        }}>
          <span className="shimmer">{resume.name}</span>
        </h1>

        {/* Title row */}
        <div className="animate-fade-up d-200" style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 14, marginBottom: 18 }}>
          <div style={{ height: 1, width: 36, background: 'linear-gradient(90deg, transparent, var(--teal))' }} />
          <h2 style={{ fontFamily: 'Syne', fontWeight: 700, fontSize: 'clamp(.95rem, 2.5vw, 1.45rem)' }} className="gt-teal">
            {resume.title}
          </h2>
          <div style={{ height: 1, width: 36, background: 'linear-gradient(90deg, var(--teal), transparent)' }} />
        </div>

        {/* Tagline */}
        <p className="animate-fade-up d-300" style={{
          color: '#5a6a82', fontSize: 'clamp(.88rem, 1.8vw, 1.05rem)',
          maxWidth: 500, margin: '0 auto 30px', lineHeight: 1.9,
        }}>
          {resume.tagline}
        </p>

        {/* Info pills */}
        <div className="animate-fade-up d-400 info-pills" style={{ marginBottom: 28 ,
           marginLeft:10,display: 'flex', 
  flexWrap: 'wrap', 
  justifyContent: 'center', 
  gap: 8, 
 }}>
          {[
            { icon: '📍', text: resume.location },
            { icon: '✉️', text: resume.email },
            { icon: '📱', text: resume.phone },
          ].map(item => (
            <span key={item.text} style={{
              display: 'inline-flex', alignItems: 'center', gap: 6,
              padding: '5px 13px', borderRadius: 10,marginLeft:10,
              background: 'rgba(255,255,255,.025)', border: '1px solid rgba(255,255,255,.065)',
              fontFamily: 'JetBrains Mono', fontSize: 11, color: '#7a8fa8',
            }}>
              {item.icon} {item.text}
            </span>
          ))}
        </div>

        {/* CTAs */}
        <div className="animate-fade-up d-500 hero-ctas"  style={{ 
  display: 'flex', 
  flexWrap: 'wrap',
  justifyContent: 'center', 
  gap: 12, 
  marginBottom: 48 
}}>
          <button className="btn-primary" onClick={() => go('projects')}>
            View Projects →
          </button>
          <button className="btn-outline" style={{ marginLeft: 1 }} onClick={() => go('contact')}>
            Get in Touch
          </button>
        </div>

        {/* Scroll hint */}
        <div className="animate-float" style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 6, opacity: .3, paddingBottom: 10, paddingTop: 30 }}>
          <span style={{ fontFamily: 'JetBrains Mono', fontSize: 9, color: 'var(--muted)', letterSpacing: '.14em' }}>SCROLL</span>
          <div style={{ width: 1, height: 56, background: 'linear-gradient(to bottom, var(--teal), transparent)' }} />
        </div>
      </div>
    </section>
  )
}
