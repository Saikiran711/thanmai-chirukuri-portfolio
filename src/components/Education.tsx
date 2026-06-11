import { useInView } from '../hooks'
import { resume } from '../data/resume'

const COLORS = ['var(--teal)', 'var(--violet)', 'var(--amber)']

export default function Education() {
  const { ref, inView } = useInView()

  return (
    <section id="education" className="section-pad" style={{ position: 'relative' }}>
      <div style={{ position: 'absolute', left: '20%', top: '10%', width: 320, height: 320, borderRadius: '50%', background: 'radial-gradient(circle, rgba(124,109,240,.06), transparent 70%)', filter: 'blur(70px)', pointerEvents: 'none' }} />

      <div ref={ref} className="container">
        <div style={{ opacity: inView ? 1 : 0, transform: inView ? 'none' : 'translateY(20px)', transition: 'all .7s ease', marginBottom: 'clamp(32px,5vw,48px)' }}>
          <p className="eyebrow">— Academic Background</p>
          <h2 style={{ fontFamily: 'Syne', fontWeight: 800, fontSize: 'clamp(1.6rem,3.5vw,2.7rem)', marginTop: 10 }}>
            <span className="gt">Education</span>
          </h2>
          <div className="section-divider" style={{ marginTop: 10 }} />
        </div>

        <div className="edu-grid">
          {resume.education.map((edu, i) => (
            <div key={i} className="glass-card" style={{
              borderRadius: 20, padding: 'clamp(18px,3.5vw,26px)',
              borderTop: `2px solid ${COLORS[i]}`,
              opacity: inView ? 1 : 0, transform: inView ? 'none' : 'translateY(28px)',
              transition: `all .68s ease ${i * 0.14}s`,
            }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 14 }}>
                <span style={{
                  width: 42, height: 42, borderRadius: 11, fontSize: 19,
                  background: `${COLORS[i]}13`, border: `1px solid ${COLORS[i]}26`,
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                }}>{edu.icon}</span>
                <span style={{
                  fontFamily: 'JetBrains Mono', fontSize: 12, fontWeight: 600,
                  color: COLORS[i], background: `${COLORS[i]}10`,
                  border: `1px solid ${COLORS[i]}22`, padding: '4px 11px', borderRadius: 99,
                }}>{edu.score}</span>
              </div>
              <h3 style={{ fontFamily: 'Syne', fontWeight: 700, fontSize: 'clamp(13px,1.8vw,15px)', marginBottom: 6, lineHeight: 1.4, color: '#dde6f0' }}>{edu.degree}</h3>
              <p style={{ fontFamily: 'Inter', fontSize: 'clamp(12px,1.6vw,13.5px)', color: COLORS[i], marginBottom: 7, fontWeight: 500 }}>{edu.institution}</p>
              <p style={{ fontFamily: 'JetBrains Mono', fontSize: 11, color: 'var(--muted)' }}>{edu.period}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
