import { useEffect } from 'react'
import Navbar from '../components/Navbar'
import Footer from '../components/Footer'
import TransitionLink from '../components/TransitionLink'
import { useScrollReveal } from '../hooks/useScrollReveal'

const values = [
  {
    title: 'Resultado acima de tudo',
    desc: 'Bonito é importante, mas vender é o que paga as contas. Toda decisão começa pela meta de receita.',
    bg: 'linear-gradient(135deg,#6C7BFF,#8C98FF)', shadow: '0 10px 24px rgba(108,123,255,0.35)',
    icon: <path d="M13 2L3 14h7l-1 8 10-12h-7l1-8z" fill="#fff" />,
  },
  {
    title: 'Automação com propósito',
    desc: 'Tecnologia só vale quando libera tempo e gera venda. Nada de complexidade pela complexidade.',
    bg: 'linear-gradient(135deg,#0B0B0F,#2a2a3a)', shadow: '0 10px 24px rgba(11,11,15,0.25)',
    icon: <path d="M12 3v4M12 17v4M3 12h4M17 12h4M6 6l2.5 2.5M15.5 15.5L18 18M18 6l-2.5 2.5M8.5 15.5L6 18" stroke="#6C7BFF" strokeWidth="2" strokeLinecap="round" />,
  },
  {
    title: 'Decisões por dados',
    desc: 'Sem achismo. Testamos, medimos e ajustamos toda semana — o número decide, não a opinião.',
    bg: 'linear-gradient(135deg,#6C7BFF,#8C98FF)', shadow: '0 10px 24px rgba(108,123,255,0.35)',
    icon: <path d="M3 3v18h18M7 14l3-4 4 3 5-7" stroke="#fff" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />,
  },
  {
    title: 'Parceria de verdade',
    desc: 'O sucesso do cliente é o nosso. Crescemos juntos, lado a lado, no longo prazo.',
    bg: 'linear-gradient(135deg,#0B0B0F,#2a2a3a)', shadow: '0 10px 24px rgba(11,11,15,0.25)',
    icon: <><circle cx="9" cy="8" r="3.2" stroke="#fff" strokeWidth="1.9"/><path d="M3.5 19c0-3 2.5-5 5.5-5s5.5 2 5.5 5M16 11l2 2 4-4" stroke="#6C7BFF" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round"/></>,
  },
]

const stats = [
  { val: '2026', label: 'fundada', accent: true },
  { val: '120+', label: 'marcas atendidas', accent: false },
  { val: '100%', label: 'foco em e-commerce', accent: false },
]

export default function Sobre() {
  useScrollReveal()
  useEffect(() => { window.scrollTo(0, 0) }, [])

  return (
    <div style={{ position: 'relative', width: '100%', overflow: 'hidden', background: '#F7F8FA' }}>
      <Navbar />
      <div className="syn-grid" />
      <div aria-hidden="true">
        <div className="syn-orb" style={{ position: 'fixed', top: '30%', left: '-7%', width: 500, height: 500, background: 'radial-gradient(circle,rgba(108,123,255,.16),transparent 66%)', filter: 'blur(85px)', zIndex: 0, pointerEvents: 'none', animation: 'synDrift1 26s ease-in-out infinite' }} />
        <div className="syn-orb" style={{ position: 'fixed', top: '58%', right: '-7%', width: 540, height: 540, background: 'radial-gradient(circle,rgba(108,123,255,.14),transparent 66%)', filter: 'blur(90px)', zIndex: 0, pointerEvents: 'none', animation: 'synDrift2 32s ease-in-out infinite' }} />
      </div>

      {/* HERO */}
      <section style={{ position: 'relative', padding: 'clamp(80px,14vh,170px) clamp(20px,5vw,64px) 80px', overflow: 'hidden' }}>
        <div className="syn-word" style={{ right: '-1%', bottom: '-9%', fontSize: '19vw' }}>Sobre</div>
        <div style={{ position: 'relative', zIndex: 10, maxWidth: 880 }}>
          <div style={{ display: 'inline-flex', alignItems: 'center', padding: '7px 15px', borderRadius: 999, background: 'rgba(255,255,255,0.7)', border: '1px solid rgba(11,11,15,0.06)', backdropFilter: 'blur(10px)', fontSize: 13, fontWeight: 700, color: '#6C7BFF', letterSpacing: '.04em' }}>
            SOBRE
          </div>
          <h1 className="syn-display" style={{ fontSize: 'clamp(38px,5.6vw,72px)', lineHeight: 1.03, fontWeight: 800, letterSpacing: '-.035em', margin: '22px 0 0', color: '#0B0B0F' }}>
            Construímos ecossistemas<br />digitais que crescem sozinhos.
          </h1>
          <p style={{ maxWidth: 600, margin: '24px 0 0', fontSize: 19, lineHeight: 1.6, color: 'rgba(11,11,15,.6)', fontWeight: 500 }}>
            A Synapse nasceu para dar às pequenas marcas a mesma infraestrutura de vendas das gigantes, sem a complexidade delas.
          </p>
        </div>
      </section>

      {/* MANIFESTO */}
      <section style={{ position: 'relative', zIndex: 5, padding: '30px clamp(20px,5vw,64px) 90px' }}>
        <div className="reveal" style={{ maxWidth: 1100, margin: '0 auto', background: '#0B0B0F', borderRadius: 32, padding: '64px 56px', position: 'relative', overflow: 'hidden' }}>
          <div style={{ position: 'absolute', top: -100, right: -60, width: 520, height: 520, background: 'radial-gradient(circle,rgba(108,123,255,.32),transparent 62%)', filter: 'blur(70px)', pointerEvents: 'none' }} />
          <div style={{ position: 'relative', maxWidth: 760 }}>
            <div className="syn-display" style={{ fontSize: 'clamp(24px,2.6vw,34px)', lineHeight: 1.4, fontWeight: 600, letterSpacing: '-.02em', color: '#fff' }}>
              Acreditamos que toda marca merece vender como as grandes. Por isso unimos{' '}
              <span style={{ color: '#9aa6ff' }}>e-commerce, automação e dados</span>{' '}
              num só ecossistema — para que o crescimento deixe de depender de sorte e passe a ser previsível.
            </div>
          </div>
        </div>
      </section>

      {/* VALUES — grid 2×2 */}
      <section style={{ position: 'relative', zIndex: 5, padding: '0 clamp(20px,5vw,64px) 90px' }}>
        <h2 className="syn-display reveal" style={{ fontSize: 'clamp(28px,3.4vw,44px)', fontWeight: 800, letterSpacing: '-.03em', color: '#0B0B0F', margin: '0 0 36px', maxWidth: 520 }}>
          No que a gente acredita.
        </h2>
        <div className="syn-grid-2" style={{ display: 'grid', gridTemplateColumns: 'repeat(2,1fr)', gap: 24, maxWidth: 1100 }}>
          {values.map(({ title, desc, bg, shadow, icon }) => (
            <div key={title} className="reveal" style={{ background: '#fff', border: '1px solid rgba(11,11,15,0.06)', borderRadius: 24, padding: 34, boxShadow: '0 16px 44px rgba(11,11,15,0.05)' }}>
              <div style={{ width: 50, height: 50, borderRadius: 14, background: bg, display: 'flex', alignItems: 'center', justifyContent: 'center', boxShadow: shadow }}>
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none">{icon}</svg>
              </div>
              <h3 className="syn-display" style={{ fontSize: 22, fontWeight: 700, margin: '20px 0 0', color: '#0B0B0F' }}>{title}</h3>
              <p style={{ fontSize: 16, lineHeight: 1.6, color: 'rgba(11,11,15,0.6)', margin: '10px 0 0' }}>{desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* STATS — inline, sem cards */}
      <section style={{ position: 'relative', zIndex: 5, padding: '0 clamp(20px,5vw,64px) 110px' }}>
        <div className="reveal syn-stat-strip" style={{ maxWidth: 1100, margin: '0 auto', display: 'flex', borderTop: '1px solid rgba(11,11,15,0.08)', borderBottom: '1px solid rgba(11,11,15,0.08)' }}>
          {stats.map(({ val, label, accent }, i) => (
            <div key={val} className="syn-stat-item" style={{
              flex: 1, padding: '40px 28px', textAlign: 'center',
              borderRight: i < stats.length - 1 ? '1px solid rgba(11,11,15,0.08)' : 'none',
            }}>
              <div className="syn-display syn-stat-num" style={{ fontSize: 56, fontWeight: 800, color: accent ? '#6C7BFF' : '#0B0B0F', letterSpacing: '-.03em', lineHeight: 1 }}>{val}</div>
              <div style={{ fontSize: 14.5, color: 'rgba(11,11,15,0.5)', fontWeight: 600, marginTop: 10 }}>{label}</div>
            </div>
          ))}
        </div>
      </section>

      {/* CTA */}
      <section style={{ position: 'relative', zIndex: 5, background: '#0B0B0F', padding: '110px 32px 80px', overflow: 'hidden', textAlign: 'center' }}>
        <div className="syn-orb" style={{ position: 'absolute', top: -100, left: '50%', transform: 'translateX(-50%)', width: 860, height: 560, background: 'radial-gradient(ellipse at center,rgba(108,123,255,.38),transparent 65%)', filter: 'blur(60px)', pointerEvents: 'none', animation: 'synDrift3 22s ease-in-out infinite' }} />
        <div style={{ position: 'relative', zIndex: 2, maxWidth: 720, margin: '0 auto' }}>
          <h2 className="syn-display" style={{ fontSize: 'clamp(34px,4.6vw,60px)', lineHeight: 1.04, fontWeight: 800, letterSpacing: '-.035em', margin: 0, color: '#fff' }}>
            Vamos crescer<br />juntos?
          </h2>
          <TransitionLink to="/comecar" className="syn-cta syn-cta-dk" style={{
            marginTop: 36,
            background: '#fff', color: '#0B0B0F',
            fontSize: 15.5, fontWeight: 700,
            padding: '11px 11px 11px 28px',
            boxShadow: '0 16px 50px rgba(108,123,255,.4)',
          }}>
            Começar com a Synapse
            <span className="syn-cta-icon">
              <svg width="15" height="15" viewBox="0 0 24 24" fill="none">
                <path d="M5 12h14M13 6l6 6-6 6" stroke="#0B0B0F" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
            </span>
          </TransitionLink>
        </div>
      </section>
      <Footer />
    </div>
  )
}
