import { useEffect } from 'react'
import Navbar from '../components/Navbar'
import Footer from '../components/Footer'
import TransitionLink from '../components/TransitionLink'
import { useScrollReveal } from '../hooks/useScrollReveal'

const cases = [
  {
    sector: 'E-commerce · Moda', name: 'Urban Wear', metric: '+287%', label: 'taxa de conversão',
    desc: 'Loja reconstruída e recuperação de carrinho automatizada triplicaram as finalizações em 90 dias.',
    bg: 'linear-gradient(135deg,#0B0B0F,#2a2a3a)',
    glow: 'radial-gradient(circle at 75% 20%,rgba(108,123,255,0.5),transparent 55%)',
  },
  {
    sector: 'Alimentação · Delivery', name: 'RegisPudim', metric: '+142%', label: 'pedidos online',
    desc: 'Jornada de pedido sem atrito e automação por SMS dobraram a recompra por cliente.',
    bg: 'linear-gradient(135deg,#6C7BFF,#5562e8)',
    glow: 'radial-gradient(circle at 25% 25%,rgba(255,255,255,0.35),transparent 55%)',
  },
  {
    sector: 'Arte · Marketplace', name: 'Galeria de Arte', metric: '+310%', label: 'vendas totais',
    desc: 'Lançamentos curados com sequências de e-mail no tempo certo transformaram visitantes em colecionadores.',
    bg: 'linear-gradient(135deg,#1a1a24,#3a3a52)',
    glow: 'radial-gradient(circle at 70% 30%,rgba(108,123,255,0.45),transparent 55%)',
  },
]

const testimonials = [
  { quote: '"A Synapse mudou completamente como vendemos online. É como ter um time de crescimento no piloto automático."', name: 'Marina Alves', role: 'Fundadora, Urban Wear', initial: 'M', bg: 'linear-gradient(135deg,#6C7BFF,#8C98FF)' },
  { quote: '"Dobramos os pedidos online em um único trimestre. Só as automações se pagaram em poucas semanas."', name: 'Régis Monteiro', role: 'Dono, RegisPudim', initial: 'R', bg: '#6C7BFF' },
  { quote: '"De um site parado a um ecossistema de verdade. Cada jornada de compra agora é intencional e mensurável."', name: 'Lucas Pereira', role: 'Diretor, Galeria de Arte', initial: 'L', bg: 'linear-gradient(135deg,#1a1a28,#3a3a52)' },
]

export default function Resultados() {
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
      <section style={{ position: 'relative', padding: 'clamp(80px,14vh,170px) clamp(20px,5vw,64px) 70px', overflow: 'hidden' }}>
        <div className="syn-word" style={{ right: '-1%', bottom: '-7%', fontSize: '16vw' }}>Resultados</div>
        <div style={{ position: 'relative', zIndex: 10, maxWidth: 820 }}>
          <div style={{ display: 'inline-flex', alignItems: 'center', gap: 8, padding: '7px 15px', borderRadius: 999, background: 'rgba(255,255,255,0.7)', border: '1px solid rgba(11,11,15,0.06)', backdropFilter: 'blur(10px)', fontSize: 13, fontWeight: 700, color: '#6C7BFF', letterSpacing: '.04em' }}>
            RESULTADOS
          </div>
          <h1 className="syn-display" style={{ fontSize: 'clamp(40px,6vw,76px)', lineHeight: 1.02, fontWeight: 800, letterSpacing: '-.035em', margin: '22px 0 0', color: '#0B0B0F' }}>
            Números que<br />falam por si.
          </h1>
          <p style={{ maxWidth: 560, margin: '24px 0 0', fontSize: 19, lineHeight: 1.6, color: 'rgba(11,11,15,.6)', fontWeight: 500 }}>
            Crescimento real, medido e consistente em negócios de todos os tamanhos.
          </p>
        </div>

        {/* Metrics — 4-col stat strip, sem card boxes */}
        <div className="reveal syn-stat-strip" style={{ position: 'relative', zIndex: 10, margin: '56px 0 0', maxWidth: 1100, display: 'flex', borderTop: '1px solid rgba(11,11,15,0.08)' }}>
          {[
            { val: '+240%', label: 'receita média', accent: true },
            { val: '98%', label: 'retenção de clientes', accent: false },
            { val: '5×', label: 'lançamento mais rápido', accent: false },
            { val: '1.2k+', label: 'pedidos por dia', accent: true },
          ].map(({ val, label, accent }, i) => (
            <div key={val} className="syn-stat-item" style={{ flex: 1, padding: '32px 28px', borderRight: i < 3 ? '1px solid rgba(11,11,15,0.08)' : 'none' }}>
              <div className="syn-display syn-stat-num" style={{ fontSize: 46, fontWeight: 800, color: accent ? '#6C7BFF' : '#0B0B0F', letterSpacing: '-.03em', lineHeight: 1 }}>{val}</div>
              <div style={{ fontSize: 14, color: 'rgba(11,11,15,0.5)', fontWeight: 600, marginTop: 8 }}>{label}</div>
            </div>
          ))}
        </div>
      </section>

      {/* CASES — featured hero + 2-col */}
      <section style={{ position: 'relative', zIndex: 5, padding: '60px clamp(20px,5vw,64px) 90px' }}>
        <h2 className="syn-display" style={{ fontSize: 'clamp(28px,3.4vw,44px)', fontWeight: 800, letterSpacing: '-.03em', color: '#0B0B0F', margin: '0 0 36px', maxWidth: 520 }}>
          Negócios reais.<br />Crescimento real.
        </h2>

        {/* Featured case */}
        <div className="reveal syn-case-featured" style={{
          borderRadius: 28, overflow: 'hidden', position: 'relative',
          background: cases[0].bg, marginBottom: 24,
          display: 'grid', gridTemplateColumns: '1fr auto', gap: 40, alignItems: 'center',
          padding: '44px clamp(20px,4vw,44px)',
        }}>
          <div style={{ position: 'absolute', inset: 0, background: cases[0].glow, pointerEvents: 'none' }} />
          <div style={{ position: 'relative' }}>
            <span style={{ color: 'rgba(255,255,255,0.65)', fontWeight: 700, fontSize: 12, letterSpacing: '.06em', textTransform: 'uppercase' }}>{cases[0].sector}</span>
            <h3 className="syn-display" style={{ fontSize: 30, fontWeight: 700, margin: '10px 0 0', color: '#fff' }}>{cases[0].name}</h3>
            <p style={{ fontSize: 15.5, lineHeight: 1.6, color: 'rgba(255,255,255,0.58)', margin: '12px 0 0', maxWidth: 440 }}>{cases[0].desc}</p>
          </div>
          <div style={{ position: 'relative', textAlign: 'right', flexShrink: 0 }}>
            <div className="syn-display" style={{ fontSize: 'clamp(48px,12vw,88px)', fontWeight: 800, color: '#fff', letterSpacing: '-.04em', lineHeight: 1 }}>{cases[0].metric}</div>
            <div style={{ fontSize: 15, color: 'rgba(255,255,255,0.58)', fontWeight: 600, marginTop: 4 }}>{cases[0].label}</div>
          </div>
        </div>

        {/* Two supporting cases */}
        <div className="syn-grid-2" style={{ display: 'grid', gridTemplateColumns: 'repeat(2,1fr)', gap: 24 }}>
          {cases.slice(1).map(({ sector, name, metric, label, desc, bg, glow }) => (
            <div key={name} className="reveal" style={{ borderRadius: 28, overflow: 'hidden', background: '#fff', border: '1px solid rgba(11,11,15,0.06)', boxShadow: '0 24px 60px rgba(11,11,15,0.07)' }}>
              <div style={{ height: 160, background: bg, position: 'relative', display: 'flex', alignItems: 'flex-end', padding: '20px 24px' }}>
                <div style={{ position: 'absolute', inset: 0, background: glow }} />
                <span style={{ position: 'relative', color: '#fff', fontWeight: 700, fontSize: 12, letterSpacing: '.06em', textTransform: 'uppercase', opacity: 0.82 }}>{sector}</span>
              </div>
              <div style={{ padding: '24px 28px' }}>
                <h3 className="syn-display" style={{ fontSize: 20, fontWeight: 700, margin: 0, color: '#0B0B0F' }}>{name}</h3>
                <div className="syn-display" style={{ fontSize: 44, fontWeight: 800, color: '#6C7BFF', letterSpacing: '-.02em', margin: '6px 0 2px', lineHeight: 1 }}>{metric}</div>
                <div style={{ fontSize: 13.5, color: 'rgba(11,11,15,0.5)', fontWeight: 600 }}>{label}</div>
                <p style={{ fontSize: 14, lineHeight: 1.55, color: 'rgba(11,11,15,0.5)', margin: '12px 0 0' }}>{desc}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* TESTIMONIALS — featured left + 2-stack right */}
      <section style={{ position: 'relative', zIndex: 5, padding: '0 clamp(20px,5vw,64px) 110px' }}>
        <div className="syn-grid-asym" style={{ display: 'grid', gridTemplateColumns: '1.65fr 1fr', gap: 24, maxWidth: 1180, alignItems: 'start' }}>

          {/* Featured — grande e dark */}
          <div className="reveal" style={{
            padding: '44px 40px 40px',
            borderRadius: 26,
            background: '#0B0B0F',
            border: '1px solid rgba(255,255,255,0.07)',
            boxShadow: '0 24px 64px rgba(11,11,15,0.16)',
            position: 'relative',
            overflow: 'hidden',
          }}>
            <div style={{ position: 'absolute', top: -80, right: -40, width: 320, height: 320, background: 'radial-gradient(circle,rgba(108,123,255,.28),transparent 65%)', filter: 'blur(60px)', pointerEvents: 'none' }} />
            <div style={{ position: 'relative' }}>
              <p className="syn-display" style={{ fontSize: 22, lineHeight: 1.5, fontWeight: 600, color: '#fff', margin: '0 0 36px', letterSpacing: '-.015em' }}>
                {testimonials[1].quote}
              </p>
              <div style={{ display: 'flex', alignItems: 'center', gap: 14 }}>
                <div style={{ width: 50, height: 50, borderRadius: '50%', background: '#6C7BFF', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#fff', fontWeight: 700, fontSize: 18, flexShrink: 0 }}>{testimonials[1].initial}</div>
                <div>
                  <div style={{ fontSize: 15, fontWeight: 700, color: '#fff' }}>{testimonials[1].name}</div>
                  <div style={{ fontSize: 13, color: 'rgba(255,255,255,0.46)', fontWeight: 600, marginTop: 2 }}>{testimonials[1].role}</div>
                </div>
              </div>
            </div>
          </div>

          {/* Stack dos outros dois */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: 24 }}>
            {[testimonials[0], testimonials[2]].map(({ quote, name, role, initial, bg }) => (
              <div key={name} className="reveal" style={{
                padding: '28px 28px',
                borderRadius: 26,
                background: '#fff',
                border: '1px solid rgba(11,11,15,0.06)',
                boxShadow: '0 16px 44px rgba(11,11,15,0.05)',
              }}>
                <p className="syn-display" style={{ fontSize: 16, lineHeight: 1.55, fontWeight: 600, color: '#0B0B0F', margin: '0 0 22px', letterSpacing: '-.01em' }}>{quote}</p>
                <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                  <div style={{ width: 40, height: 40, borderRadius: '50%', background: bg, display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#fff', fontWeight: 700, fontSize: 14, flexShrink: 0 }}>{initial}</div>
                  <div>
                    <div style={{ fontSize: 14, fontWeight: 700, color: '#0B0B0F' }}>{name}</div>
                    <div style={{ fontSize: 12.5, color: 'rgba(11,11,15,0.46)', fontWeight: 600, marginTop: 1 }}>{role}</div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section style={{ position: 'relative', zIndex: 5, background: '#0B0B0F', padding: '110px 32px 80px', overflow: 'hidden', textAlign: 'center' }}>
        <div className="syn-orb" style={{ position: 'absolute', top: -100, left: '50%', transform: 'translateX(-50%)', width: 860, height: 560, background: 'radial-gradient(ellipse at center,rgba(108,123,255,.38),transparent 65%)', filter: 'blur(60px)', pointerEvents: 'none', animation: 'synDrift3 22s ease-in-out infinite' }} />
        <div style={{ position: 'relative', zIndex: 2, maxWidth: 720, margin: '0 auto' }}>
          <h2 className="syn-display" style={{ fontSize: 'clamp(34px,4.6vw,60px)', lineHeight: 1.04, fontWeight: 800, letterSpacing: '-.035em', margin: 0, color: '#fff' }}>
            Seu negócio pode ser<br />o próximo case.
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
