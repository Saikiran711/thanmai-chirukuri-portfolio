import { useInView } from '../hooks'
import { resume } from '../data/resume'
import { openWhatsApp, openEmail } from '../utils/whatsapp'

export default function Contact() {
  const { ref, inView } = useInView()

  const S = (d: number): React.CSSProperties => ({
    opacity: inView ? 1 : 0, transform: inView ? 'none' : 'translateY(22px)',
    transition: `all .68s ease ${d}s`,
  })

  const CARDS = [
    { icon: '📧', label: 'Email', value: resume.email, color: 'var(--teal)',
      onClick: () => openEmail('Hiring Opportunity', `Hi ${resume.name}, I visited your portfolio and I'm interested in working together.`) },
    { icon: '📱', label: 'Phone', value: resume.phone, href: `tel:${resume.phone}`, color: 'var(--violet)' },
    { icon: '💬', label: 'WhatsApp', value: 'Chat on WhatsApp', color: '#25D366',
      onClick: () => openWhatsApp(false, `Hi ${resume.name}, I visited your portfolio and would like to connect`) },
    { icon: '📍', label: 'Location', value: resume.location, color: 'var(--amber)' },
  ]

  return (
    <section id="contact" style={{ paddingTop: 'clamp(56px,10vw,120px)', paddingBottom: 60, position: 'relative', background: 'rgba(6,10,24,.55)' }}>
      <div style={{ position: 'absolute', left: '50%', top: '15%', transform: 'translateX(-50%)', width: 500, height: 500, borderRadius: '50%', background: 'radial-gradient(circle, rgba(0,229,200,.05), transparent 65%)', filter: 'blur(80px)', pointerEvents: 'none' }} />

      <div ref={ref} className="container" style={{ maxWidth: 860, textAlign: 'center' }}>
        <p className="eyebrow" style={S(0)}>— Let's Talk</p>
        <h2 style={{ ...S(0.1), fontFamily: 'Syne', fontWeight: 800, fontSize: 'clamp(1.8rem,5vw,3.2rem)', marginTop: 10, marginBottom: 12 }}>
          Get in <span className="gt">Touch</span>
        </h2>
        <p style={{ ...S(0.18), color: '#4e6278', fontSize: 'clamp(13px,1.8vw,15px)', maxWidth: 420, margin: '0 auto', marginBottom: 'clamp(28px,5vw,44px)', lineHeight: 1.85 }}>
          Open to data analyst roles, internships, and collaborations. Let's build something meaningful together.
        </p>

        {/* Contact cards */}
        <div className="contact-grid" style={S(0.26)}>
          {CARDS.map((c, i) => {
            const base: React.CSSProperties = {
              display: 'block', padding: 'clamp(14px,3vw,20px) 12px',
              borderRadius: 16, textDecoration: 'none',
              background: 'var(--card)', border: '1px solid var(--border)',
              cursor: 'pointer', transition: 'all .26s cubic-bezier(.22,1,.36,1)',
              opacity: inView ? 1 : 0, transform: inView ? 'none' : 'translateY(20px)',
              transitionDelay: `${0.28 + i * 0.08}s`,
            }
            const hIn = (e: React.MouseEvent<HTMLElement>) => {
              const el = e.currentTarget as HTMLElement
              el.style.borderColor = c.color + '40'; el.style.transform = 'translateY(-4px)'
              el.style.boxShadow = '0 14px 40px rgba(0,0,0,.3)'
            }
            const hOut = (e: React.MouseEvent<HTMLElement>) => {
              const el = e.currentTarget as HTMLElement
              el.style.borderColor = 'var(--border)'; el.style.transform = ''
              el.style.boxShadow = ''
            }
            const inner = (
              <>
                <span style={{ display: 'block', fontSize: 'clamp(18px,4vw,24px)', marginBottom: 7 }}>{c.icon}</span>
                <span style={{ display: 'block', fontFamily: 'JetBrains Mono', fontSize: 10, color: c.color, letterSpacing: '.12em', marginBottom: 4, textTransform: 'uppercase' }}>{c.label}</span>
                <span style={{ display: 'block', fontFamily: 'Inter', fontSize: 'clamp(10px,1.5vw,12px)', color: '#7a8fa8', wordBreak: 'break-all', lineHeight: 1.5 }}>{c.value}</span>
              </>
            )
            return c.onClick
              ? <button key={c.label} type="button" onClick={c.onClick} style={base} onMouseEnter={hIn} onMouseLeave={hOut}>{inner}</button>
              : <a key={c.label} href={c.href ?? '#'} style={base} onMouseEnter={hIn} onMouseLeave={hOut}>{inner}</a>
          })}
        </div>

        {/* CTA */}
      {/* CTA */}
<div style={S(0.5)}>
  <a
    href={`mailto:${resume.email}?subject=${encodeURIComponent(
      'Hiring Opportunity'
    )}&body=${encodeURIComponent(
      `Hi ${resume.name}, I visited your portfolio and I'm interested.`
    )}`}
    style={{
      display: 'inline-flex',
      alignItems: 'center',
      gap: 10,
      padding: 'clamp(12px,2vw,15px) clamp(26px,5vw,40px)',
      borderRadius: 15,
      textDecoration: 'none',
      background: 'linear-gradient(135deg, var(--teal), var(--violet))',
      color: '#fff',
      fontFamily: 'Inter',
      fontWeight: 700,
      fontSize: 'clamp(13px,2vw,15px)',
      boxShadow: '0 8px 32px rgba(0,229,200,.25)',
      transition: 'transform .25s, box-shadow .25s',
    }}
    onMouseEnter={(e) => {
      e.currentTarget.style.transform = 'translateY(-3px)';
      e.currentTarget.style.boxShadow =
        '0 16px 44px rgba(0,229,200,.4)';
    }}
    onMouseLeave={(e) => {
      e.currentTarget.style.transform = '';
      e.currentTarget.style.boxShadow =
        '0 8px 32px rgba(0,229,200,.25)';
    }}
  >
    ✉️ Send an Email
  </a>
</div>

        {/* Footer */}
        <div style={{ marginTop: 'clamp(40px,6vw,70px)', paddingTop: 28, borderTop: '1px solid var(--border2)' }}>
          <p style={{ fontFamily: 'JetBrains Mono', fontSize: 11, color: 'var(--muted)' }}>
            © 2026 {resume.name} · Built with React + Vite + TypeScript
          </p>
        </div>
      </div>
    </section>
  )
}
