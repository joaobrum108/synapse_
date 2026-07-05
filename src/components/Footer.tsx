import TransitionLink from './TransitionLink'

export default function Footer() {
  return (
    <div style={{ background: '#0B0B0F', padding: '0 32px 40px' }}>
      <div className="syn-footer-bar" style={{
        borderTop: '1px solid rgba(255,255,255,0.07)',
        paddingTop: 32,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        maxWidth: 1180,
        margin: '0 auto',
        flexWrap: 'wrap',
        gap: 16,
      }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
            <path d="M12 2v20M2 12h20M5 5l14 14M19 5L5 19" stroke="#fff" strokeWidth="2" strokeLinecap="round"/>
          </svg>
          <span className="syn-display" style={{ fontSize: 16, fontWeight: 700, color: '#fff' }}>Synapse</span>
        </div>

        <div style={{ display: 'flex', gap: 26, flexWrap: 'wrap' }}>
          {[
            { to: '/solucoes', label: 'Soluções' },
            { to: '/processo', label: 'Processo' },
            { to: '/resultados', label: 'Resultados' },
            { to: '/sobre', label: 'Sobre' },
          ].map(({ to, label }) => (
            <TransitionLink
              key={to}
              to={to}
              style={{ textDecoration: 'none', color: 'rgba(255,255,255,.55)', fontSize: 14, fontWeight: 600 }}
            >
              {label}
            </TransitionLink>
          ))}
        </div>

        <span style={{ fontSize: 13, color: 'rgba(255,255,255,.35)' }}>© 2026 Synapse</span>
      </div>
    </div>
  )
}
