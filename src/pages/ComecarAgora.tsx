import { useEffect, useState } from 'react'
import TransitionLink from '../components/TransitionLink'

export default function ComecarAgora() {
  const [showPw, setShowPw] = useState(false)

  useEffect(() => { window.scrollTo(0, 0) }, [])

  return (
    <div style={{ position: 'relative', width: '100%', minHeight: '100vh', display: 'flex', flexWrap: 'wrap', background: '#F7F8FA' }}>
      <div className="syn-grid" style={{ position: 'absolute' }} />

      {/* LEFT: BRAND PANEL */}
      <div className="syn-auth-brand" style={{ flex: 1.1, minWidth: 380, position: 'relative', background: '#0B0B0F', overflow: 'hidden', display: 'flex', alignItems: 'center', padding: 64, minHeight: '100vh', order: 0 }}>
        <div className="syn-orb" style={{ position: 'absolute', top: -100, left: -60, width: 560, height: 560, background: 'radial-gradient(circle,rgba(108,123,255,.36),transparent 62%)', filter: 'blur(70px)', pointerEvents: 'none', animation: 'synDrift1 20s ease-in-out infinite' }} />
        <div className="syn-orb" style={{ position: 'absolute', bottom: -160, right: -80, width: 480, height: 480, background: 'radial-gradient(circle,rgba(108,123,255,.2),transparent 64%)', filter: 'blur(80px)', pointerEvents: 'none', animation: 'synDrift2 26s ease-in-out infinite' }} />
        <div style={{ position: 'relative', zIndex: 2, maxWidth: 460 }}>
          <TransitionLink to="/" style={{ textDecoration: 'none', display: 'inline-flex', alignItems: 'center', gap: 10, marginBottom: 32 }}>
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none"><path d="M12 2v20M2 12h20M5 5l14 14M19 5L5 19" stroke="#fff" strokeWidth="2" strokeLinecap="round"/></svg>
            <span className="syn-display" style={{ fontSize: 18, fontWeight: 700, letterSpacing: '-0.02em', color: '#fff' }}>Synapse</span>
          </TransitionLink>
          <h2 className="syn-display" style={{ fontSize: 'clamp(32px,3.4vw,46px)', lineHeight: 1.08, fontWeight: 800, letterSpacing: '-.03em', color: '#fff', margin: 0 }}>
            Comece a vender<br />mais em minutos.
          </h2>
          <p style={{ fontSize: 17, lineHeight: 1.6, color: 'rgba(255,255,255,.6)', fontWeight: 500, margin: '18px 0 0' }}>
            Crie sua conta e tenha acesso ao ecossistema completo de e-commerce, automação e dados.
          </p>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 15, marginTop: 34 }}>
            {['Loja sob medida pronta para vender', 'Automações que recuperam vendas', 'Dados e métricas em tempo real'].map((item) => (
              <div key={item} style={{ display: 'flex', alignItems: 'center', gap: 12, fontSize: 16, fontWeight: 600, color: '#fff' }}>
                <div style={{ width: 26, height: 26, borderRadius: 8, background: 'rgba(108,123,255,.2)', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
                  <svg width="15" height="15" viewBox="0 0 24 24" fill="none"><path d="M20 6L9 17l-5-5" stroke="#9aa6ff" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round"/></svg>
                </div>
                {item}
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* RIGHT: FORM */}
      <div className="syn-auth-form" style={{ flex: 1, minWidth: 360, display: 'flex', flexDirection: 'column', padding: '36px 48px', minHeight: '100vh', order: 1 }}>
        <TransitionLink to="/entrar" style={{ textDecoration: 'none', alignSelf: 'flex-end', fontSize: 14, fontWeight: 600, color: 'rgba(11,11,15,.6)' }}>
          Já tem conta? <span style={{ color: '#6C7BFF', fontWeight: 700 }}>Entrar</span>
        </TransitionLink>

        <div style={{ flex: 1, display: 'flex', flexDirection: 'column', justifyContent: 'center', maxWidth: 400, width: '100%', margin: '0 auto', padding: '30px 0' }}>
          <h1 className="syn-display" style={{ fontSize: 38, fontWeight: 800, letterSpacing: '-.03em', margin: 0, color: '#0B0B0F' }}>Crie sua conta</h1>
          <p style={{ fontSize: 16, color: 'rgba(11,11,15,.55)', fontWeight: 500, margin: '10px 0 0' }}>Grátis para começar. Sem cartão de crédito.</p>

          <div style={{ display: 'flex', gap: 12, marginTop: 28 }}>
            <button style={{ flex: 1, display: 'inline-flex', alignItems: 'center', justifyContent: 'center', gap: 9, background: '#fff', border: '1px solid rgba(11,11,15,.12)', borderRadius: 12, padding: 13, fontSize: 14.5, fontWeight: 600, color: '#0B0B0F', cursor: 'pointer' }}>
              <svg width="18" height="18" viewBox="0 0 24 24"><path fill="#4285F4" d="M22.5 12.2c0-.7-.1-1.4-.2-2H12v3.8h5.9a5 5 0 01-2.2 3.3v2.7h3.5c2-1.9 3.3-4.7 3.3-7.8z"/><path fill="#34A853" d="M12 23c3 0 5.5-1 7.3-2.7l-3.5-2.7c-1 .7-2.3 1.1-3.8 1.1-2.9 0-5.4-2-6.3-4.6H2v2.8A11 11 0 0012 23z"/><path fill="#FBBC05" d="M5.7 14.1a6.6 6.6 0 010-4.2V7.1H2a11 11 0 000 9.8l3.7-2.8z"/><path fill="#EA4335" d="M12 5.4c1.6 0 3 .6 4.2 1.6l3.1-3.1A11 11 0 002 7.1l3.7 2.8C6.6 7.3 9.1 5.4 12 5.4z"/></svg>
              Google
            </button>
            <button style={{ flex: 1, display: 'inline-flex', alignItems: 'center', justifyContent: 'center', gap: 9, background: '#fff', border: '1px solid rgba(11,11,15,.12)', borderRadius: 12, padding: 13, fontSize: 14.5, fontWeight: 600, color: '#0B0B0F', cursor: 'pointer' }}>
              <svg width="17" height="17" viewBox="0 0 24 24" fill="#0B0B0F"><path d="M17.05 12.5c0-2 1.6-3 1.7-3.1-1-1.4-2.4-1.6-2.9-1.6-1.2-.1-2.4.7-3 .7-.6 0-1.6-.7-2.6-.7-1.3 0-2.6.8-3.3 2-1.4 2.4-.4 6 1 8 .7 1 1.4 2 2.4 2 1 0 1.3-.6 2.5-.6s1.5.6 2.5.6 1.7-1 2.3-2c.7-1 1-2 1-2-.1 0-2-.8-2-3.3z"/></svg>
              Apple
            </button>
          </div>

          <div style={{ display: 'flex', alignItems: 'center', gap: 14, margin: '22px 0' }}>
            <div style={{ flex: 1, height: 1, background: 'rgba(11,11,15,.1)' }} />
            <span style={{ fontSize: 13, color: 'rgba(11,11,15,.4)', fontWeight: 600 }}>ou</span>
            <div style={{ flex: 1, height: 1, background: 'rgba(11,11,15,.1)' }} />
          </div>

          <label style={{ fontSize: 13.5, fontWeight: 600, color: '#0B0B0F', display: 'block', marginBottom: 7 }}>Nome</label>
          <input type="text" placeholder="Seu nome" className="syn-input" style={{ width: '100%', padding: '14px 16px', border: '1px solid rgba(11,11,15,.12)', borderRadius: 12, fontSize: 15, background: '#fff', outline: 'none', color: '#0B0B0F', boxSizing: 'border-box' }} />

          <label style={{ fontSize: 13.5, fontWeight: 600, color: '#0B0B0F', display: 'block', margin: '16px 0 7px' }}>E-mail</label>
          <input type="email" placeholder="voce@empresa.com" className="syn-input" style={{ width: '100%', padding: '14px 16px', border: '1px solid rgba(11,11,15,.12)', borderRadius: 12, fontSize: 15, background: '#fff', outline: 'none', color: '#0B0B0F', boxSizing: 'border-box' }} />

          <label style={{ fontSize: 13.5, fontWeight: 600, color: '#0B0B0F', display: 'block', margin: '16px 0 7px' }}>Senha</label>
          <div style={{ position: 'relative' }}>
            <input type={showPw ? 'text' : 'password'} placeholder="Crie uma senha" className="syn-input" style={{ width: '100%', padding: '14px 46px 14px 16px', border: '1px solid rgba(11,11,15,.12)', borderRadius: 12, fontSize: 15, background: '#fff', outline: 'none', color: '#0B0B0F', boxSizing: 'border-box' }} />
            <button onClick={() => setShowPw(!showPw)} style={{ position: 'absolute', right: 6, top: '50%', transform: 'translateY(-50%)', background: 'none', border: 'none', cursor: 'pointer', padding: 9, display: 'flex', color: 'rgba(11,11,15,.45)' }}>
              <svg width="19" height="19" viewBox="0 0 24 24" fill="none"><path d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7-10-7-10-7z" stroke="currentColor" strokeWidth="1.8"/><circle cx="12" cy="12" r="3" stroke="currentColor" strokeWidth="1.8"/></svg>
            </button>
          </div>

          <button style={{ marginTop: 26, width: '100%', background: '#0B0B0F', color: '#fff', fontSize: 16, fontWeight: 600, padding: 16, border: 'none', borderRadius: 12, cursor: 'pointer', boxShadow: '0 12px 30px rgba(11,11,15,.22)' }}>
            Criar conta
          </button>

          <p style={{ textAlign: 'center', fontSize: 12.5, color: 'rgba(11,11,15,.45)', fontWeight: 500, margin: '18px 0 0', lineHeight: 1.5 }}>
            Ao criar a conta você concorda com os{' '}
            <a href="#" style={{ color: '#6C7BFF', fontWeight: 600, textDecoration: 'none' }}>Termos</a>{' '}
            e a{' '}
            <a href="#" style={{ color: '#6C7BFF', fontWeight: 600, textDecoration: 'none' }}>Política de Privacidade</a>.
          </p>
        </div>
      </div>
    </div>
  )
}
