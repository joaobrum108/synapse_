import { useEffect } from 'react'
import Navbar from '../components/Navbar'
import Footer from '../components/Footer'
import TransitionLink from '../components/TransitionLink'
import { useScrollReveal } from '../hooks/useScrollReveal'

export default function Processo() {
  useScrollReveal()
  useEffect(() => { window.scrollTo(0, 0) }, [])

  const steps = [
    {
      num: '01', title: 'Descoberta',
      desc: 'Mergulhamos no seu negócio, clientes e números atuais. Entendemos onde a receita está vazando e onde está o maior potencial.',
      tags: ['Auditoria de funil', 'Análise de dados', 'Mapa de oportunidades'], dark: false,
    },
    {
      num: '02', title: 'Estratégia',
      desc: 'Desenhamos o ecossistema completo: storefront, automações e jornadas. Cada decisão amarrada a uma meta de receita.',
      tags: ['Blueprint de jornada', 'Plano de automações', 'Metas e KPIs'], dark: false,
    },
    {
      num: '03', title: 'Construção',
      desc: 'Colocamos tudo de pé: loja sob medida, fluxos automatizados e integrações. Rápido, sem quebrar o que já funciona.',
      tags: ['Loja sob medida', 'Automações ativas', 'Integrações de pagamento'], dark: false,
    },
    {
      num: '04', title: 'Otimização',
      desc: 'Acompanhamos os números e testamos sem parar. Cada semana é uma chance de converter mais com o mesmo tráfego.',
      tags: ['Testes A/B', 'Relatórios mensais', 'Melhoria contínua'], dark: true,
    },
  ]

  const stats = [
    { val: '5×', label: 'lançamento mais rápido' },
    { val: '30d', label: 'para os primeiros resultados' },
    { val: '∞', label: 'otimização contínua' },
  ]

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
        <div className="syn-word" style={{ right: '-1%', bottom: '-9%', fontSize: '17vw' }}>Processo</div>
        <div className="syn-orb" style={{ position: 'absolute', top: -100, right: '8%', width: 540, height: 540, background: 'radial-gradient(circle,rgba(108,123,255,0.24),transparent 65%)', filter: 'blur(80px)', zIndex: 0, pointerEvents: 'none', animation: 'synDrift1 22s ease-in-out infinite' }} />
        <div style={{ position: 'relative', zIndex: 10, maxWidth: 820 }}>
          <div style={{ display: 'inline-flex', alignItems: 'center', padding: '7px 15px', borderRadius: 999, background: 'rgba(255,255,255,0.7)', border: '1px solid rgba(11,11,15,0.06)', backdropFilter: 'blur(10px)', fontSize: 13, fontWeight: 700, color: '#6C7BFF', letterSpacing: '.04em' }}>
            PROCESSO
          </div>
          <h1 className="syn-display" style={{ fontSize: 'clamp(40px,6vw,76px)', lineHeight: 1.02, fontWeight: 800, letterSpacing: '-.035em', margin: '22px 0 0', color: '#0B0B0F' }}>
            Do diagnóstico ao<br />crescimento contínuo.
          </h1>
          <p style={{ maxWidth: 560, margin: '24px 0 0', fontSize: 19, lineHeight: 1.6, color: 'rgba(11,11,15,.6)', fontWeight: 500 }}>
            Um método claro em quatro etapas, sem achismo, com entregas concretas e otimização que nunca para.
          </p>
        </div>
      </section>

      {/* STEPS */}
      <section style={{ position: 'relative', zIndex: 5, padding: '20px clamp(20px,5vw,64px) 90px' }}>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 20, maxWidth: 1000, margin: '0 auto' }}>
          {steps.map(({ num, title, desc, tags, dark }) => (
            <div key={num} className="reveal" style={{
              display: 'flex', gap: 30, alignItems: 'flex-start',
              background: dark ? '#0B0B0F' : '#fff',
              border: '1px solid rgba(11,11,15,0.06)',
              borderRadius: 26, padding: '38px 40px',
              boxShadow: dark ? '0 22px 60px rgba(11,11,15,0.14)' : '0 16px 44px rgba(11,11,15,0.05)',
              position: 'relative', overflow: 'hidden',
            }}>
              {dark && <div style={{ position: 'absolute', top: -80, right: -40, width: 360, height: 360, background: 'radial-gradient(circle,rgba(108,123,255,.3),transparent 64%)', filter: 'blur(60px)', pointerEvents: 'none' }} />}
              <div className="syn-display" style={{ position: 'relative', flex: 'none', fontSize: 54, fontWeight: 800, letterSpacing: '-.03em', color: dark ? '#9aa6ff' : '#6C7BFF', lineHeight: 1, width: 96 }}>{num}</div>
              <div style={{ position: 'relative', flex: 1 }}>
                <h3 className="syn-display" style={{ fontSize: 27, fontWeight: 700, margin: 0, color: dark ? '#fff' : '#0B0B0F' }}>{title}</h3>
                <p style={{ fontSize: 16.5, lineHeight: 1.6, color: dark ? 'rgba(255,255,255,0.6)' : 'rgba(11,11,15,0.6)', margin: '10px 0 0', maxWidth: 620 }}>{desc}</p>
                <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap', marginTop: 18 }}>
                  {tags.map((tag) => (
                    <span key={tag} style={{ fontSize: 13, fontWeight: 600, color: dark ? '#fff' : '#0B0B0F', background: dark ? 'rgba(255,255,255,0.08)' : 'rgba(108,123,255,0.1)', border: dark ? '1px solid rgba(255,255,255,0.1)' : 'none', padding: '8px 14px', borderRadius: 999 }}>{tag}</span>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* STATS — inline, sem cards */}
      <section style={{ position: 'relative', zIndex: 5, padding: '0 clamp(20px,5vw,64px) 110px' }}>
        <div className="reveal syn-stat-strip" style={{ maxWidth: 1000, margin: '0 auto', display: 'flex', borderTop: '1px solid rgba(11,11,15,0.08)', borderBottom: '1px solid rgba(11,11,15,0.08)' }}>
          {stats.map(({ val, label }, i) => (
            <div key={val} className="syn-stat-item" style={{
              flex: 1, padding: '40px 28px', textAlign: 'center',
              borderRight: i < stats.length - 1 ? '1px solid rgba(11,11,15,0.08)' : 'none',
            }}>
              <div className="syn-display syn-stat-num" style={{ fontSize: 56, fontWeight: 800, color: '#0B0B0F', letterSpacing: '-.03em', lineHeight: 1 }}>{val}</div>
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
            Vamos desenhar<br />o seu crescimento?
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
