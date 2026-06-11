import { useRef, useState } from 'react'
import { useInView } from '../hooks'
import { resume } from '../data/resume'

function ProjectCard({ project }: { project: typeof resume.projects[0] }) {
  const cardRef = useRef<HTMLDivElement>(null)
  const [tilt, setTilt] = useState({ x: 0, y: 0 })
  const [hovered, setHovered] = useState(false)

  const onMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const card = cardRef.current; if (!card) return
    const rect = card.getBoundingClientRect()
    setTilt({
      x: (e.clientY - rect.top - rect.height / 2) / 22,
      y: -(e.clientX - rect.left - rect.width / 2) / 22,
    })
  }

  return (
    <div
      ref={cardRef}
      onMouseMove={onMouseMove}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => { setTilt({ x: 0, y: 0 }); setHovered(false) }}
      style={{
        borderRadius: 22, padding: 'clamp(18px,4vw,26px)',
        background: 'linear-gradient(150deg, rgba(10,15,32,.97), rgba(14,20,40,.92))',
        border: `1px solid ${hovered ? project.accent + '40' : 'var(--border)'}`,
        transition: 'border-color .3s, box-shadow .3s',
        boxShadow: hovered ? `0 24px 64px rgba(0,0,0,.5), 0 0 0 1px ${project.accent}1a` : '0 4px 20px rgba(0,0,0,.2)',
        transform: `perspective(900px) rotateX(${tilt.x}deg) rotateY(${tilt.y}deg) translateY(${hovered ? -5 : 0}px)`,
        transformStyle: 'preserve-3d', cursor: 'default', height: '100%',
      }}
    >
      {/* Accent bar */}
      <div style={{ height: 2, borderRadius: 1, background: `linear-gradient(90deg, ${project.accent}, transparent)`, marginBottom: 20 }} />

      {/* Icon + title */}
      <div style={{ display: 'flex', alignItems: 'flex-start', gap: 12, marginBottom: 12 }}>
        <span style={{
          width: 42, height: 42, borderRadius: 12, flexShrink: 0,
          background: `${project.accent}14`, border: `1px solid ${project.accent}25`,
          display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 20,
        }}>{project.emoji}</span>
        <h3 style={{ fontFamily: 'Syne', fontWeight: 700, fontSize: 'clamp(14px,2vw,16px)', lineHeight: 1.35, color: '#dde6f0', marginTop: 4 }}>{project.title}</h3>
      </div>

      <p style={{ color: '#4e6278', fontSize: 'clamp(12.5px,1.7vw,13.5px)', lineHeight: 1.8, marginBottom: 16 }}>{project.description}</p>

      <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: 8, marginBottom: 18 }}>
        {project.highlights.map((h, hi) => (
          <li key={hi} style={{ display: 'flex', gap: 10, fontSize: 'clamp(12px,1.6vw,13px)', color: '#7a8fa8', lineHeight: 1.65 }}>
            <span style={{ flexShrink: 0, marginTop: 5, width: 5, height: 5, borderRadius: '50%', background: project.accent }} />
            {h}
          </li>
        ))}
      </ul>

      <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6 }}>
        {project.tags.map(tag => (
          <span key={tag} style={{
            fontFamily: 'JetBrains Mono', fontSize: 11, padding: '3px 10px', borderRadius: 99,
            background: `${project.accent}0d`, border: `1px solid ${project.accent}22`, color: project.accent,
          }}>{tag}</span>
        ))}
      </div>
    </div>
  )
}

export default function Projects() {
  const { ref, inView } = useInView()

  return (
    <section id="projects" className="section-pad" style={{ position: 'relative', background: 'rgba(6,10,24,.4)' }}>
      <div style={{ position: 'absolute', right: '5%', top: '10%', width: 320, height: 320, borderRadius: '50%', background: 'radial-gradient(circle, rgba(0,229,200,.05), transparent 70%)', filter: 'blur(60px)', pointerEvents: 'none' }} />

      <div ref={ref} className="container">
        <div style={{ opacity: inView ? 1 : 0, transform: inView ? 'none' : 'translateY(20px)', transition: 'all .7s ease', marginBottom: 'clamp(32px,5vw,48px)' }}>
          <p className="eyebrow">— Featured Work</p>
          <h2 style={{ fontFamily: 'Syne', fontWeight: 800, fontSize: 'clamp(1.6rem,3.5vw,2.7rem)', marginTop: 10 }}>
            My <span className="gt">Projects</span>
          </h2>
          <div className="section-divider" style={{ marginTop: 10 }} />
        </div>

        <div className="projects-grid">
          {resume.projects.map((p, i) => (
            <div key={p.title} style={{
              opacity: inView ? 1 : 0, transform: inView ? 'none' : 'translateY(32px)',
              transition: `opacity .68s ease ${i * 0.14}s, transform .68s ease ${i * 0.14}s`,
            }}>
              <ProjectCard project={p} />
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
