import { useInView } from '../hooks'
import { resume } from '../data/resume'

export default function Skills() {
  const { ref, inView } = useInView()

  return (
    <section id="skills" className="section-pad" style={{ position: 'relative', background: 'rgba(6,10,24,.55)' }}>
      <div style={{ position: 'absolute', right: '-5%', top: '20%', width: 380, height: 380, borderRadius: '50%', background: 'radial-gradient(circle, rgba(124,109,240,.07), transparent 70%)', filter: 'blur(70px)', pointerEvents: 'none' }} />
      <div style={{ position: 'absolute', left: '5%', bottom: '10%', width: 260, height: 260, borderRadius: '50%', background: 'radial-gradient(circle, rgba(0,229,200,.05), transparent 70%)', filter: 'blur(60px)', pointerEvents: 'none' }} />

      <div ref={ref} className="container">
        {/* Heading */}
        <div style={{ opacity: inView ? 1 : 0, transform: inView ? 'none' : 'translateY(20px)', transition: 'all .7s ease', marginBottom: 'clamp(32px,5vw,48px)' }}>
          <p className="eyebrow">— Skill Matrix</p>
          <h2 style={{ fontFamily: 'Syne', fontWeight: 800, fontSize: 'clamp(1.6rem,3.5vw,2.7rem)', marginTop: 10 }}>
            Tech <span className="gt">Expertise</span>
          </h2>
          <div className="section-divider" style={{ marginTop: 10 }} />
        </div>

        {/* Cards */}
        <div className="skills-grid">
          {resume.skills.map((cat, ci) => (
            <div key={cat.category} className="glass-card" style={{
              padding: 'clamp(16px,3vw,22px)',
              borderRadius: 18,
              borderTop: `2px solid ${cat.color}`,
              opacity: inView ? 1 : 0,
              transform: inView ? 'none' : 'translateY(28px)',
              transition: `opacity .65s ease ${ci * 0.09}s, transform .65s ease ${ci * 0.09}s`,
            }}>
              {/* Header */}
              <div style={{ display: 'flex', alignItems: 'center', gap: 9, marginBottom: 14 }}>
                <div style={{
                  width: 26, height: 26, borderRadius: 7,
                  background: `${cat.color}18`, border: `1px solid ${cat.color}35`,
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                }}>
                  <div style={{ width: 7, height: 7, borderRadius: '50%', background: cat.color, boxShadow: `0 0 7px ${cat.color}` }} />
                </div>
                <span style={{ fontFamily: 'JetBrains Mono', fontSize: 11, color: cat.color, letterSpacing: '.1em', textTransform: 'uppercase', fontWeight: 600 }}>
                  {cat.category}
                </span>
              </div>

              {/* Chips */}
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6 }}>
                {cat.items.map(skill => (
                  <span key={skill} className="skill-chip" style={{
                    background: `${cat.color}10`,
                    border: `1px solid ${cat.color}28`,
                    color: cat.color,
                  }}
                  onMouseEnter={e => { (e.currentTarget as HTMLElement).style.background = `${cat.color}22` }}
                  onMouseLeave={e => { (e.currentTarget as HTMLElement).style.background = `${cat.color}10` }}>
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>

        {/* Tools strip */}
        <div style={{
          marginTop: 'clamp(28px,4vw,44px)', paddingTop: 28, borderTop: '1px solid var(--border2)',
          display: 'flex', alignItems: 'flex-start', gap: 14, flexWrap: 'wrap',
          opacity: inView ? 1 : 0, transition: 'opacity .7s ease .55s',
        }}>
          <span style={{ fontFamily: 'JetBrains Mono', fontSize: 11, color: 'var(--muted)', whiteSpace: 'nowrap', flexShrink: 0, paddingTop: 3 }}>FAMILIAR WITH →</span>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 7 }}>
            {['Jupyter Notebook', 'Google Colab', 'GitHub', 'VS Code', 'Power BI Desktop'].map(t => (
              <span key={t} className="pill">{t}</span>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
