import { useInView } from '../hooks'
import { resume } from '../data/resume'

// Simulated Python code lines for the avatar
const CODE_LINES = [
  { indent: 0, text: 'import pandas as pd',       color: '#00e5c8' },
  { indent: 0, text: 'import numpy as np',         color: '#00e5c8' },
  { indent: 0, text: '',                            color: '' },
  { indent: 0, text: 'class DataAnalyst:',          color: '#7c6df0' },
  { indent: 1, text: 'name = "Thanmai"',            color: '#f59e0b' },
  { indent: 1, text: 'skills = [',                  color: '#e2e8f0' },
  { indent: 2, text: '"Power BI",',                 color: '#ff6b9d' },
  { indent: 2, text: '"Python",',                   color: '#ff6b9d' },
  { indent: 2, text: '"SQL",',                      color: '#ff6b9d' },
  { indent: 1, text: ']',                           color: '#e2e8f0' },
]

export default function About() {
  const { ref, inView } = useInView()

  const S = (delay: number): React.CSSProperties => ({
    opacity: inView ? 1 : 0,
    transform: inView ? 'none' : 'translateY(26px)',
    transition: `opacity .75s ease ${delay}s, transform .75s ease ${delay}s`,
  })

  return (
    <section id="about" className="section-pad" style={{ position: 'relative' }}>
      <div style={{ position: 'absolute', left: 0, top: '30%', width: 320, height: 320, borderRadius: '50%', background: 'radial-gradient(circle, rgba(0,229,200,.06), transparent 70%)', filter: 'blur(70px)', pointerEvents: 'none' }} />

      <div ref={ref} className="container about-grid">

        {/* LEFT — Code editor avatar */}
        <div style={{ ...S(0), display: 'flex', justifyContent: 'center' }}>
          <div style={{ position: 'relative', width: 'min(340px, 100%)' }}>

            {/* Outer spin ring */}
            <div className="animate-spin-slow" style={{ position: 'absolute', inset: -18, borderRadius: 24, border: '1px dashed rgba(0,229,200,.12)', pointerEvents: 'none' }} />

            {/* Code editor card */}
            <div style={{
              borderRadius: 18,
              background: 'linear-gradient(145deg, #0d1117, #161b22)',
              border: '1px solid rgba(0,229,200,.15)',
              boxShadow: '0 0 60px rgba(0,229,200,.08), 0 24px 64px rgba(0,0,0,.5)',
              overflow: 'hidden',
            }}>
              {/* Window chrome */}
              <div style={{ padding: '10px 14px', background: '#21262d', display: 'flex', alignItems: 'center', gap: 8, borderBottom: '1px solid rgba(255,255,255,.06)' }}>
                <span style={{ width: 11, height: 11, borderRadius: '50%', background: '#ff5f57', display: 'inline-block' }} />
                <span style={{ width: 11, height: 11, borderRadius: '50%', background: '#febc2e', display: 'inline-block' }} />
                <span style={{ width: 11, height: 11, borderRadius: '50%', background: '#28c840', display: 'inline-block' }} />
                <span style={{ fontFamily: 'JetBrains Mono', fontSize: 11, color: '#8b949e', marginLeft: 8 }}>analyst.py</span>
              </div>

              {/* Code body */}
              <div style={{ padding: '16px 18px 20px', fontFamily: 'JetBrains Mono, monospace', fontSize: 'clamp(11px, 2.5vw, 13px)', lineHeight: 1.85 }}>
                {CODE_LINES.map((line, i) => (
                  <div key={i} style={{ display: 'flex', opacity: inView ? 1 : 0, transition: `opacity .5s ease ${0.1 + i * 0.07}s` }}>
                    <span style={{ color: '#3d444d', minWidth: 22, userSelect: 'none', flexShrink: 0, fontSize: 10, paddingTop: 2 }}>{line.text ? i + 1 : ''}</span>
                    <span style={{ paddingLeft: line.indent * 16, color: line.color || 'transparent', whiteSpace: 'pre' }}>
                      {line.text || '\u00A0'}
                    </span>
                  </div>
                ))}
                {/* Blinking cursor */}
                <div style={{ display: 'flex', marginTop: 2 }}>
                  <span style={{ color: '#3d444d', minWidth: 22, fontSize: 10 }}>{CODE_LINES.length + 1}</span>
                  <span style={{ paddingLeft: 16, color: '#00e5c8' }}>
                    {'    '}<span className="animate-blink" style={{ display: 'inline-block', width: 8, height: 14, background: '#00e5c8', borderRadius: 1, verticalAlign: 'middle' }} />
                  </span>
                </div>
              </div>
            </div>

            {/* Floating badges */}
            {[
              { label: 'Power BI', icon: '📊', top: '-14px', right: '-14px', delay: '0s',   color: 'var(--violet)' },
              { label: 'Python',   icon: '🐍', bottom: '-14px', left: '-14px', delay: '1.8s', color: 'var(--teal)' },
              { label: 'ML',       icon: '🤖', top: '50%',  right: '-18px',  delay: '0.9s', color: 'var(--rose)' },
            ].map(b => (
              <div key={b.label} className="badge-float animate-float" style={{
                top: b.top, right: b.right, bottom: b.bottom, left: b.left,
                color: b.color, animationDelay: b.delay,
              }}>
                {b.icon} {b.label}
              </div>
            ))}
          </div>
        </div>

        {/* RIGHT — Text */}
        <div>
          <p className="eyebrow" style={S(0.05)}>— About Me</p>
          <h2 style={{ ...S(0.12), fontFamily: 'Syne', fontWeight: 800, fontSize: 'clamp(1.7rem, 3.5vw, 2.7rem)', lineHeight: 1.15, marginTop: 10, marginBottom: 8 }}>
            Passionate about <span className="gt">Data</span>
          </h2>
          <div className="section-divider" style={{ ...S(0.18), marginBottom: 22 }} />

          <p style={{ ...S(0.24), color: '#7a8fa8', lineHeight: 1.9, fontSize: 'clamp(13px, 1.8vw, 15px)', marginBottom: 24 }}>
            {resume.about}
          </p>

          <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: 10, marginBottom: 30 }}>
            {resume.summary.map((pt, i) => (
              <li key={i} style={{ ...S(0.28 + i * 0.07), display: 'flex', alignItems: 'flex-start', gap: 11, fontSize: 'clamp(13px, 1.6vw, 14px)', color: '#7a8fa8' }}>
                <span style={{
                  flexShrink: 0, marginTop: 2, width: 18, height: 18, borderRadius: 6,
                  background: 'rgba(0,229,200,.1)', display: 'flex', alignItems: 'center', justifyContent: 'center',
                  fontSize: 10, color: 'var(--teal)',
                }}>✓</span>
                {pt}
              </li>
            ))}
          </ul>

          <div style={S(0.55)} className="stats-grid">
            {[{ val: '3+', label: 'Projects' }, { val: '8.0', label: 'CGPA' }, { val: '6+', label: 'Tools' }].map(s => (
              <div key={s.label} style={{
                padding: 'clamp(12px, 2vw, 18px) 12px', borderRadius: 16, textAlign: 'center',
                background: 'var(--card)', border: '1px solid var(--border)',
                transition: 'transform .25s, box-shadow .25s',
              }}
              onMouseEnter={e => { (e.currentTarget as HTMLElement).style.transform = 'translateY(-3px)'; (e.currentTarget as HTMLElement).style.boxShadow = '0 12px 32px rgba(0,0,0,.3)' }}
              onMouseLeave={e => { (e.currentTarget as HTMLElement).style.transform = ''; (e.currentTarget as HTMLElement).style.boxShadow = '' }}
              >
                <div style={{ fontFamily: 'Syne', fontWeight: 800, fontSize: 'clamp(1.4rem, 3vw, 1.75rem)' }} className="gt">{s.val}</div>
                <div style={{ fontFamily: 'JetBrains Mono', fontSize: 11, color: 'var(--muted)', marginTop: 4 }}>{s.label}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
