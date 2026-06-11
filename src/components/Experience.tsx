import { useInView } from '../hooks'
import { resume } from '../data/resume'

export default function Experience() {
  const { ref, inView } = useInView()

  return (
    <section id="experience" className="section-pad" style={{ position: 'relative' }}>
      <div style={{ position: 'absolute', left: '5%', bottom: '20%', width: 280, height: 280, borderRadius: '50%', background: 'radial-gradient(circle, rgba(255,107,157,.05), transparent 70%)', filter: 'blur(65px)', pointerEvents: 'none' }} />

      <div ref={ref} className="container">
        {/* Heading */}
        <div style={{ opacity: inView ? 1 : 0, transform: inView ? 'none' : 'translateY(20px)', transition: 'all .7s ease', marginBottom: 'clamp(32px,5vw,48px)' }}>
          <p className="eyebrow">— Work History</p>
          <h2 style={{ fontFamily: 'Syne', fontWeight: 800, fontSize: 'clamp(1.6rem,3.5vw,2.7rem)', marginTop: 10 }}>
            Professional <span className="gt">Experience</span>
          </h2>
          <div className="section-divider" style={{ marginTop: 10 }} />
        </div>

        {/* Timeline */}
        <div style={{ maxWidth: 800 }}>
          {resume.experience.map((exp, i) => (
            <div key={i} style={{
              position: 'relative',
              paddingLeft: 'clamp(22px,5vw,36px)',
              opacity: inView ? 1 : 0,
              transform: inView ? 'none' : 'translateY(28px)',
              transition: `all .75s ease ${i * 0.15}s`,
              marginBottom: i < resume.experience.length - 1 ? 'clamp(28px,5vw,44px)' : 0,
            }}>
              <div className="tl-line" />
              <div className="tl-dot" />

              <div className="glass-card" style={{ borderRadius: 18, padding: 'clamp(16px,4vw,28px)' }}>
                <div className="exp-card-top">
                  <div>
                    <h3 style={{ fontFamily: 'Syne', fontWeight: 700, fontSize: 'clamp(15px,2.5vw,19px)', marginBottom: 4, lineHeight: 1.3 }}>{exp.role}</h3>
                    <div style={{ display: 'flex', alignItems: 'center', gap: 7, flexWrap: 'wrap' }}>
                      <span style={{ fontFamily: 'Inter', fontWeight: 600, fontSize: 13 }} className="gt-teal">{exp.company}</span>
                      <span style={{ color: 'var(--muted)', fontSize: 12 }}>·</span>
                      <span style={{ fontFamily: 'JetBrains Mono', fontSize: 11, color: 'var(--muted)' }}>{exp.location}</span>
                    </div>
                  </div>
                  <div style={{ display: 'flex', gap: 6, flexWrap: 'wrap' }}>
                    <span className="pill">{exp.period}</span>
                    <span className="pill">{exp.type}</span>
                  </div>
                </div>

                <div style={{ height: 1, background: 'var(--border2)', margin: 'clamp(12px,2vw,16px) 0' }} />

                <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: 10 }}>
                  {exp.points.map((pt, pi) => (
                    <li key={pi} style={{ display: 'flex', gap: 11, fontSize: 'clamp(13px,1.7vw,14px)', color: '#7a8fa8', lineHeight: 1.75 }}>
                      <span style={{ flexShrink: 0, marginTop: 7, width: 5, height: 5, borderRadius: '50%', background: 'var(--teal)' }} />
                      {pt}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
