import { useLocation } from 'react-router-dom'
import TransitionLink from './TransitionLink'

export default function Navbar() {
  const { pathname } = useLocation()

  const links = [
    { to: '/solucoes', label: 'Soluções' },
    { to: '/processo', label: 'Processo' },
    { to: '/resultados', label: 'Resultados' },
    { to: '/sobre', label: 'Sobre' },
  ]

  const Divider = () => (
    <div style={{ width: 1, height: 18, background: 'rgba(11,11,15,0.1)', flexShrink: 0, margin: '0 4px' }} />
  )

  return (
    <nav className="syn-nav-pill" style={{
      position: 'fixed',
      top: 20,
      left: '50%',
      transform: 'translateX(-50%)',
      zIndex: 100,
      display: 'flex',
      alignItems: 'center',
      gap: 2,
      padding: '7px 8px 7px 18px',
      backdropFilter: 'blur(24px)',
      WebkitBackdropFilter: 'blur(24px)',
      background: 'rgba(247,248,250,0.94)',
      border: '1px solid rgba(11,11,15,0.09)',
      borderRadius: 999,
      boxShadow: '0 4px 24px rgba(11,11,15,0.07), inset 0 1px 0 rgba(255,255,255,0.8)',
      whiteSpace: 'nowrap',
    }}>

      {/* Nav links */}
      <div className="syn-nav-links" style={{ display: 'flex', alignItems: 'center', gap: 1 }}>
        {links.map(({ to, label }) => (
          <TransitionLink
            key={to}
            to={to}
            style={{
              textDecoration: 'none',
              color: '#0B0B0F',
              fontSize: 13.5,
              fontWeight: pathname === to ? 700 : 500,
              opacity: pathname === to ? 1 : 0.62,
              padding: '7px 13px',
              borderRadius: 999,
              background: pathname === to ? 'rgba(108,123,255,0.1)' : 'transparent',
              transition: 'all .18s ease',
              display: 'inline-block',
            }}
          >
            {label}
          </TransitionLink>
        ))}
      </div>

      <Divider />

      {/* Logo */}
      <TransitionLink to="/" style={{
        textDecoration: 'none',
        display: 'flex', alignItems: 'center', gap: 7,
        padding: '6px 12px',
      }}>
        <svg width="17" height="17" viewBox="0 0 24 24" fill="none">
          <path d="M12 2v20M2 12h20M5 5l14 14M19 5L5 19" stroke="#0B0B0F" strokeWidth="2" strokeLinecap="round"/>
        </svg>
        <span className="syn-display" style={{ fontSize: 15, fontWeight: 700, letterSpacing: '-0.02em', color: '#0B0B0F' }}>
          Synapse
        </span>
      </TransitionLink>

      <Divider />

      {/* CTA */}
      <TransitionLink
        to="/comecar"
        className="syn-btn syn-cta syn-cta-lt"
        style={{
          textDecoration: 'none',
          display: 'inline-flex', alignItems: 'center', gap: 8,
          background: '#0B0B0F', color: '#fff',
          fontSize: 13.5, fontWeight: 600,
          padding: '9px 10px 9px 16px',
          borderRadius: 999,
          boxShadow: '0 4px 14px rgba(11,11,15,0.18)',
        }}
      >
        Começar agora
        <span className="syn-cta-icon" style={{ width: 28, height: 28 }}>
          <svg width="13" height="13" viewBox="0 0 24 24" fill="none">
            <path d="M5 12h14M13 6l6 6-6 6" stroke="#fff" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"/>
          </svg>
        </span>
      </TransitionLink>

    </nav>
  )
}
