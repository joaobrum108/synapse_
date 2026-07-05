import { useEffect, useState } from 'react'
import Navbar from '../components/Navbar'
import Footer from '../components/Footer'
import TransitionLink from '../components/TransitionLink'
import { useScrollReveal } from '../hooks/useScrollReveal'

type ViewKey = 'visao' | 'pedidos' | 'produtos' | 'metricas' | 'clientes'
type RangeKey = 'dia' | 'semana' | 'mes'

const VIEWS: Record<ViewKey, { title: string; unit: string; pre: string; suf: string; dec: number; grp: boolean; base: number; chg: number; noScale?: boolean }> = {
  visao:    { title: 'Receita',           unit: 'BRL',   pre: 'R$ ', suf: '',  dec: 0, grp: true,  base: 248530, chg: 8.2 },
  pedidos:  { title: 'Pedidos',           unit: 'UN',    pre: '',    suf: '',  dec: 0, grp: true,  base: 1284,   chg: 5.1 },
  produtos: { title: 'Produtos vendidos', unit: 'UN',    pre: '',    suf: '',  dec: 0, grp: true,  base: 3920,   chg: 12.4 },
  metricas: { title: 'Conversão',         unit: 'TAXA',  pre: '',    suf: '%', dec: 1, grp: false, base: 4.8,    chg: 1.6, noScale: true },
  clientes: { title: 'Clientes',          unit: 'TOTAL', pre: '',    suf: '',  dec: 0, grp: true,  base: 12480,  chg: 27 },
}

const RANGES: Record<RangeKey, { mult: number; tip: string; tipFrac: number; axis: string[]; dot: [number, number]; line: string }> = {
  dia:    { mult: 1,   tip: 'hoje',        tipFrac: 0.05, axis: ['00h','06h','12h','18h','24h'], dot: [680,48],
            line: 'M0,190 C60,180 90,150 140,160 C190,170 220,120 270,130 C320,140 350,95 400,110 C450,125 480,70 540,85 C590,97 630,55 680,48 L720,40' },
  semana: { mult: 6.8, tip: 'esta semana', tipFrac: 0.16, axis: ['Seg','Ter','Qua','Sex','Dom'], dot: [690,60],
            line: 'M0,200 C70,180 110,205 170,150 C230,100 270,170 330,120 C390,80 430,140 500,92 C560,58 620,108 690,60 L720,55' },
  mes:    { mult: 28,  tip: 'este mês',    tipFrac: 0.27, axis: ['Sem 1','Sem 2','Sem 3','Sem 4','Hoje'], dot: [700,57],
            line: 'M0,212 C80,202 120,182 200,176 C280,170 320,142 400,130 C480,118 520,92 600,80 C660,72 690,62 720,52' },
}

function fmt(v: number, dec: number, pre: string, suf: string, grp: boolean) {
  let s = v.toFixed(dec).replace('.', ',')
  if (grp) { const parts = s.split(','); parts[0] = parts[0].replace(/\B(?=(\d{3})+(?!\d))/g, '.'); s = parts.join(',') }
  return pre + s + suf
}

function Ticker({ name, symbol, price, change, up, grad }: { name: string; symbol: string; price: string; change: string; up: boolean; grad: string }) {
  return (
    <div style={{ display: 'flex', alignItems: 'center', gap: 11, background: '#fff', border: '1px solid rgba(11,11,15,0.06)', borderRadius: 14, padding: '11px 14px', boxShadow: '0 16px 40px rgba(11,11,15,.08)', minWidth: 168 }}>
      <span style={{ width: 34, height: 34, borderRadius: '50%', background: grad, display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#fff', fontWeight: 800, fontSize: 14, fontFamily: "'Sora',sans-serif", flexShrink: 0 }}>{symbol}</span>
      <div style={{ lineHeight: 1.25 }}>
        <div style={{ fontSize: 13, fontWeight: 700, color: '#0B0B0F' }}>{name}</div>
        <div style={{ fontSize: 12, fontWeight: 600, color: 'rgba(11,11,15,.5)' }}>{price}</div>
      </div>
      <span style={{ marginLeft: 'auto', fontSize: 12, fontWeight: 700, color: up ? '#16A34A' : '#E04F5F', background: up ? 'rgba(22,163,74,.09)' : 'rgba(224,79,95,.09)', padding: '3px 8px', borderRadius: 7, whiteSpace: 'nowrap' }}>{change}</span>
    </div>
  )
}

const solutionCards = [
  {
    bg: 'linear-gradient(135deg,#6C7BFF,#8C98FF)', shadow: '0 10px 24px rgba(108,123,255,0.35)',
    icon: <path d="M3 9h18M3 9l1.5-5h15L21 9M3 9v10a1 1 0 001 1h16a1 1 0 001-1V9M8 13h8" stroke="#fff" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>,
    pct: '+34%', title: 'E-commerce sob medida',
    desc: 'Lojas rápidas e construídas para converter — do catálogo ao checkout.',
    metricLabel: 'Conversão média', metricVal: '4,8%',
    linePath: 'M0,28 C15,24 22,14 36,18 C50,22 56,8 72,10 L90,4',
  },
  {
    bg: 'linear-gradient(135deg,#0B0B0F,#2a2a3a)', shadow: '0 10px 24px rgba(11,11,15,0.25)',
    icon: <path d="M3 6.5l9 6 9-6M3 6.5v11h18v-11M3 6.5h18" stroke="#6C7BFF" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>,
    pct: '+21%', title: 'Automação de marketing',
    desc: 'E-mails e mensagens na hora certa, recuperando vendas sozinhos.',
    metricLabel: 'Carrinho recuperado', metricVal: 'R$ 38k',
    linePath: 'M0,24 C15,26 22,12 36,16 C50,20 56,6 72,12 L90,8',
  },
  {
    bg: 'linear-gradient(135deg,#6C7BFF,#8C98FF)', shadow: '0 10px 24px rgba(108,123,255,0.35)',
    icon: <path d="M3 3v18h18M7 14l3-4 4 3 5-7" stroke="#fff" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>,
    pct: '+18%', title: 'Funis & jornadas',
    desc: 'Cada ponto de contato guiando o cliente do clique à compra.',
    metricLabel: 'Ticket médio', metricVal: 'R$ 287',
    linePath: 'M0,26 C15,22 22,18 36,14 C50,10 56,14 72,9 L90,5',
  },
  {
    bg: 'linear-gradient(135deg,#0B0B0F,#2a2a3a)', shadow: '0 10px 24px rgba(11,11,15,0.25)',
    icon: <><circle cx="9" cy="8" r="3.2" stroke="#fff" strokeWidth="1.9"/><path d="M3.5 19c0-3 2.5-5 5.5-5s5.5 2 5.5 5M16 11l2 2 4-4" stroke="#6C7BFF" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round"/></>,
    pct: '+27%', title: 'CRM & gestão de pedidos',
    desc: 'Clientes, pedidos e métricas sincronizados em tempo real.',
    metricLabel: 'Clientes ativos', metricVal: '12,4k',
    linePath: 'M0,28 C15,24 22,20 36,16 C50,12 56,10 72,7 L90,4',
  },
]

export default function Solucoes() {
  useScrollReveal()
  useEffect(() => { window.scrollTo(0, 0) }, [])

  const [activeView, setActiveView] = useState<ViewKey>('visao')
  const [activeRange, setActiveRange] = useState<RangeKey>('dia')
  const [activeTab, setActiveTab] = useState<'checkout' | 'reembolso'>('checkout')
  const [payDone, setPayDone] = useState(false)
  const [lineKey, setLineKey] = useState(0)

  const vd = VIEWS[activeView]
  const rg = RANGES[activeRange]
  const scale = vd.noScale ? 1 : rg.mult
  const val = vd.base * scale
  const tipVal = Math.round(val * rg.tipFrac * Math.pow(10, vd.dec)) / Math.pow(10, vd.dec)

  function handleRange(r: RangeKey) {
    setActiveRange(r)
    setLineKey(k => k + 1)
  }

  function handlePay() {
    if (payDone) return
    setPayDone(true)
    setTimeout(() => setPayDone(false), 1900)
  }

  const sideItems: { key: ViewKey; label: string; icon: React.ReactNode }[] = [
    { key: 'visao', label: 'Visão geral', icon: <path d="M3 9.5L12 3l9 6.5V20a1 1 0 01-1 1h-5v-6H9v6H4a1 1 0 01-1-1V9.5z" strokeWidth="2" strokeLinejoin="round"/> },
    { key: 'pedidos', label: 'Pedidos', icon: <path d="M3 6h18M3 12h18M3 18h12" strokeWidth="2" strokeLinecap="round"/> },
    { key: 'produtos', label: 'Produtos', icon: <><rect x="3" y="4" width="18" height="16" rx="2" strokeWidth="2"/><path d="M3 9h18" strokeWidth="2"/></> },
    { key: 'metricas', label: 'Métricas', icon: <path d="M4 19V5m4 14v-8m4 8V8m4 11v-5m4 5V9" strokeWidth="2" strokeLinecap="round"/> },
    { key: 'clientes', label: 'Clientes', icon: <><circle cx="9" cy="8" r="3" strokeWidth="2"/><path d="M4 19c0-3 2.2-5 5-5s5 2 5 5" strokeWidth="2" strokeLinecap="round"/></> },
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
      <section style={{ position: 'relative', padding: 'clamp(80px,14vh,150px) clamp(20px,5vw,64px) 40px', overflow: 'hidden' }}>
        <div className="syn-word" style={{ right: '-1%', bottom: '-9%', fontSize: '17vw' }}>Soluções</div>
        <div className="syn-orb" style={{ position: 'absolute', top: -120, left: '6%', width: 520, height: 520, background: 'radial-gradient(circle,rgba(108,123,255,0.22),transparent 65%)', filter: 'blur(75px)', zIndex: 0, pointerEvents: 'none', animation: 'synDrift1 20s ease-in-out infinite' }} />

        {/* Floating tickers */}
        <div className="syn-hide-md" aria-hidden="true" style={{ position: 'absolute', inset: 0, zIndex: 2, pointerEvents: 'none' }}>
          <div className="syn-ticker" style={{ position: 'absolute', left: '5%', top: '24%', animationDelay: '0s' }}>
            <Ticker name="Ethereum" symbol="Ξ" price="$2.627,50" change="+1,2%" up grad="linear-gradient(135deg,#627eea,#4659c9)" />
          </div>
          <div className="syn-ticker" style={{ position: 'absolute', left: '7%', top: '58%', animationDelay: '1.4s' }}>
            <Ticker name="Bitcoin" symbol="₿" price="$50.500,00" change="+0,7%" up grad="linear-gradient(135deg,#f7931a,#e07f0a)" />
          </div>
          <div className="syn-ticker" style={{ position: 'absolute', right: '6%', top: '21%', animationDelay: '0.8s' }}>
            <Ticker name="Tether" symbol="₮" price="$1,00" change="+0,1%" up grad="linear-gradient(135deg,#26a17b,#1b7d5e)" />
          </div>
          <div className="syn-ticker" style={{ position: 'absolute', right: '5%', top: '52%', animationDelay: '2.1s' }}>
            <Ticker name="Dogecoin" symbol="Ð" price="$0,1456" change="-0,4%" up={false} grad="linear-gradient(135deg,#c2a633,#a6892a)" />
          </div>
        </div>

        <div style={{ position: 'relative', zIndex: 10, maxWidth: 760, margin: '0 auto', textAlign: 'center' }}>
          <div style={{ display: 'inline-flex', alignItems: 'center', gap: 8, padding: '7px 15px', borderRadius: 999, background: 'rgba(255,255,255,0.7)', border: '1px solid rgba(11,11,15,0.06)', backdropFilter: 'blur(10px)', fontSize: 13, fontWeight: 700, color: '#6C7BFF', letterSpacing: '.04em' }}>
            <span style={{ width: 7, height: 7, borderRadius: '50%', background: '#6C7BFF', boxShadow: '0 0 0 3px rgba(108,123,255,.2)' }} />SOLUÇÕES · NOVO
          </div>
          <h1 className="syn-display" style={{ fontSize: 'clamp(40px,6vw,76px)', lineHeight: 1.02, fontWeight: 800, letterSpacing: '-.04em', margin: '22px 0 0', color: '#0B0B0F' }}>
            Toda a sua operação<br />num só painel.
          </h1>
          <p style={{ maxWidth: 540, margin: '22px auto 0', fontSize: 19, lineHeight: 1.6, color: 'rgba(11,11,15,.6)', fontWeight: 500 }}>
            Vendas, pagamentos e métricas em tempo real — como uma plataforma financeira feita para o seu e-commerce.
          </p>
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 14, marginTop: 30, flexWrap: 'wrap' }}>
            <TransitionLink to="/comecar" className="syn-btn" style={{ textDecoration: 'none', display: 'inline-flex', alignItems: 'center', gap: 9, background: '#0B0B0F', color: '#fff', fontSize: 15.5, fontWeight: 700, padding: '15px 26px', borderRadius: 999, boxShadow: '0 10px 30px rgba(11,11,15,.2)' }}>
              Explorar painel
              <svg width="17" height="17" viewBox="0 0 24 24" fill="none"><path d="M5 12h14M13 6l6 6-6 6" stroke="#fff" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/></svg>
            </TransitionLink>
            <TransitionLink to="/sobre" className="syn-btn" style={{ textDecoration: 'none', display: 'inline-flex', alignItems: 'center', gap: 9, background: '#fff', color: '#0B0B0F', fontSize: 15.5, fontWeight: 700, padding: '15px 26px', borderRadius: 999, border: '1px solid rgba(11,11,15,.1)' }}>
              Falar com vendas
            </TransitionLink>
          </div>
        </div>
      </section>

      {/* DASHBOARD */}
      <section style={{ position: 'relative', zIndex: 5, padding: '0 clamp(12px,4vw,48px) 90px' }}>
        <div className="reveal" style={{ position: 'relative', maxWidth: 1200, margin: '0 auto', background: '#fff', border: '1px solid rgba(11,11,15,0.07)', borderRadius: 26, boxShadow: '0 40px 110px rgba(11,11,15,0.12)', overflow: 'hidden' }}>

          {/* Top bar */}
          <div style={{ display: 'flex', alignItems: 'center', gap: 18, padding: '16px 22px', borderBottom: '1px solid rgba(11,11,15,0.06)' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 9 }}>
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none"><path d="M12 2v20M2 12h20M5 5l14 14M19 5L5 19" stroke="#0B0B0F" strokeWidth="2" strokeLinecap="round"/></svg>
              <span className="syn-display" style={{ fontSize: 15.5, fontWeight: 700, color: '#0B0B0F' }}>Synapse</span>
            </div>
            <div className="syn-hide-md" style={{ flex: 1, display: 'flex', alignItems: 'center', gap: 9, maxWidth: 340, background: '#F4F5F8', border: '1px solid rgba(11,11,15,0.05)', borderRadius: 10, padding: '9px 13px' }}>
              <svg width="15" height="15" viewBox="0 0 24 24" fill="none"><circle cx="11" cy="11" r="7" stroke="rgba(11,11,15,.4)" strokeWidth="2"/><path d="M21 21l-4-4" stroke="rgba(11,11,15,.4)" strokeWidth="2" strokeLinecap="round"/></svg>
              <span style={{ fontSize: 13, color: 'rgba(11,11,15,.4)', fontWeight: 500 }}>Buscar produtos, pedidos…</span>
            </div>
            <div style={{ marginLeft: 'auto', display: 'flex', alignItems: 'center', gap: 12 }}>
              <div style={{ position: 'relative', width: 34, height: 34, borderRadius: '50%', background: '#F4F5F8', border: '1px solid rgba(11,11,15,0.05)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none"><path d="M18 8a6 6 0 10-12 0c0 7-3 9-3 9h18s-3-2-3-9M13.7 21a2 2 0 01-3.4 0" stroke="rgba(11,11,15,.55)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/></svg>
                <span style={{ position: 'absolute', top: -2, right: -2, width: 9, height: 9, borderRadius: '50%', background: '#6C7BFF', border: '2px solid #fff' }} />
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: 8, background: '#F4F5F8', border: '1px solid rgba(11,11,15,0.05)', borderRadius: 999, padding: '5px 12px 5px 6px' }}>
                <span style={{ width: 22, height: 22, borderRadius: '50%', background: 'linear-gradient(135deg,#6C7BFF,#8C98FF)', display: 'block' }} />
                <span style={{ fontSize: 12.5, fontWeight: 700, color: '#0B0B0F' }}>0x7d44…2fb9</span>
              </div>
            </div>
          </div>

          {/* Body */}
          <div style={{ display: 'flex', minHeight: 430 }}>

            {/* Sidebar */}
            <div className="syn-hide-md" style={{ width: 200, borderRight: '1px solid rgba(11,11,15,0.06)', padding: '20px 14px', display: 'flex', flexDirection: 'column', gap: 4 }}>
              {sideItems.map(({ key, label, icon }) => {
                const on = activeView === key
                return (
                  <div key={key} onClick={() => setActiveView(key)} style={{ display: 'flex', alignItems: 'center', gap: 11, padding: '11px 13px', borderRadius: 11, background: on ? 'rgba(108,123,255,.1)' : 'transparent', color: on ? '#4a57d6' : 'rgba(11,11,15,.55)', fontSize: 13.5, fontWeight: on ? 700 : 600, cursor: 'pointer', transition: 'background .2s ease,color .2s ease' }}>
                    <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke={on ? '#4a57d6' : 'rgba(11,11,15,.5)'} strokeWidth="2">{icon}</svg>
                    {label}
                  </div>
                )
              })}
              <div style={{ marginTop: 'auto', padding: 13, borderRadius: 13, background: '#0B0B0F', color: '#fff' }}>
                <div style={{ fontSize: 11, fontWeight: 700, color: '#9aa6ff', letterSpacing: '.05em' }}>PLANO PRO</div>
                <div style={{ fontSize: 12.5, color: 'rgba(255,255,255,.7)', marginTop: 5, lineHeight: 1.45 }}>Automação ilimitada e suporte prioritário.</div>
              </div>
            </div>

            {/* Main chart */}
            <div style={{ flex: 1, padding: '24px 26px', borderRight: '1px solid rgba(11,11,15,0.06)' }}>
              <div style={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', flexWrap: 'wrap', gap: 14 }}>
                <div>
                  <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                    <span className="syn-display" style={{ fontSize: 24, fontWeight: 800, color: '#0B0B0F', letterSpacing: '-.02em' }}>{vd.title}</span>
                    <span style={{ fontSize: 12, fontWeight: 700, color: 'rgba(11,11,15,.4)', background: '#F4F5F8', padding: '3px 9px', borderRadius: 7 }}>{vd.unit}</span>
                  </div>
                  <div style={{ display: 'flex', alignItems: 'baseline', gap: 10, marginTop: 10 }}>
                    <span className="syn-display" style={{ fontSize: 34, fontWeight: 800, color: '#0B0B0F', letterSpacing: '-.02em' }}>{fmt(val, vd.dec, vd.pre, vd.suf, vd.grp)}</span>
                    <span style={{ display: 'inline-flex', alignItems: 'center', gap: 3, fontSize: 14, fontWeight: 700, color: '#16A34A' }}>
                      <svg width="13" height="13" viewBox="0 0 24 24" fill="none"><path d="M5 14l7-7 7 7" stroke="#16A34A" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"/></svg>
                      +{vd.chg.toFixed(1)}%
                    </span>
                  </div>
                  <div style={{ fontSize: 12.5, color: 'rgba(11,11,15,.45)', fontWeight: 600, marginTop: 4 }}>30 jun 2026 · 09:24</div>
                </div>
                <div style={{ display: 'flex', gap: 6, background: '#F4F5F8', borderRadius: 10, padding: 4 }}>
                  {(['dia', 'semana', 'mes'] as RangeKey[]).map((r) => {
                    const on = activeRange === r
                    return (
                      <span key={r} onClick={() => handleRange(r)} style={{ fontSize: 12.5, fontWeight: on ? 700 : 600, color: on ? '#0B0B0F' : 'rgba(11,11,15,.5)', background: on ? '#fff' : 'transparent', padding: '6px 13px', borderRadius: 7, boxShadow: on ? '0 2px 6px rgba(11,11,15,.06)' : 'none', cursor: 'pointer', transition: 'all .2s ease' }}>
                        {r === 'dia' ? 'Dia' : r === 'semana' ? 'Semana' : 'Mês'}
                      </span>
                    )
                  })}
                </div>
              </div>

              <div style={{ position: 'relative', marginTop: 22, height: 240 }}>
                <svg viewBox="0 0 720 240" preserveAspectRatio="none" style={{ width: '100%', height: '100%', display: 'block' }}>
                  <defs>
                    <linearGradient id="synArea" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="0%" stopColor="rgba(108,123,255,.22)" />
                      <stop offset="100%" stopColor="rgba(108,123,255,0)" />
                    </linearGradient>
                  </defs>
                  <line x1="0" y1="60" x2="720" y2="60" stroke="rgba(11,11,15,.05)" strokeWidth="1"/>
                  <line x1="0" y1="120" x2="720" y2="120" stroke="rgba(11,11,15,.05)" strokeWidth="1"/>
                  <line x1="0" y1="180" x2="720" y2="180" stroke="rgba(11,11,15,.05)" strokeWidth="1"/>
                  <path key={`area-${lineKey}`} d={rg.line + ' L720,240 L0,240 Z'} fill="url(#synArea)" style={{ opacity: 1 }} />
                  <path key={`line-${lineKey}`} className="syn-draw" d={rg.line} fill="none" stroke="#6C7BFF" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
                  <circle cx={rg.dot[0]} cy={rg.dot[1]} r="5.5" fill="rgba(108,123,255,.5)" style={{ transformBox: 'fill-box', transformOrigin: 'center', animation: 'synPing 2.2s ease-out infinite' }} />
                  <circle cx={rg.dot[0]} cy={rg.dot[1]} r="5.5" fill="#6C7BFF" stroke="#fff" strokeWidth="3" />
                </svg>
                <div style={{ position: 'absolute', top: 18, right: 0, background: '#0B0B0F', color: '#fff', fontSize: 12, fontWeight: 700, padding: '6px 11px', borderRadius: 9, boxShadow: '0 8px 22px rgba(11,11,15,.18)' }}>
                  {fmt(tipVal, vd.dec, vd.pre, vd.suf, vd.grp)} <span style={{ color: '#9aa6ff' }}>{rg.tip}</span>
                </div>
                <div style={{ display: 'flex', justifyContent: 'space-between', marginTop: 8, fontSize: 11.5, color: 'rgba(11,11,15,.4)', fontWeight: 600 }}>
                  {rg.axis.map((a) => <span key={a}>{a}</span>)}
                </div>
              </div>
            </div>

            {/* Checkout / Refund panel */}
            <div className="syn-hide-md" style={{ width: 320, padding: '20px 22px', display: 'flex', flexDirection: 'column' }}>
              <div style={{ display: 'flex', background: '#F4F5F8', borderRadius: 11, padding: 4, marginBottom: 16 }}>
                {(['checkout', 'reembolso'] as const).map((t) => {
                  const on = activeTab === t
                  return (
                    <span key={t} onClick={() => setActiveTab(t)} style={{ flex: 1, textAlign: 'center', fontSize: 13, fontWeight: on ? 700 : 600, color: on ? '#0B0B0F' : 'rgba(11,11,15,.5)', background: on ? '#fff' : 'transparent', padding: '8px 0', borderRadius: 8, boxShadow: on ? '0 2px 6px rgba(11,11,15,.06)' : 'none', cursor: 'pointer', transition: 'all .2s ease' }}>
                      {t === 'checkout' ? 'Checkout' : 'Reembolso'}
                    </span>
                  )
                })}
              </div>

              <div style={{ display: 'flex', alignItems: 'center', gap: 9, fontSize: 13, fontWeight: 700, color: '#0B0B0F', marginBottom: 14 }}>
                <span style={{ width: 24, height: 24, borderRadius: 7, background: 'linear-gradient(135deg,#f6851b,#e2761b)', display: 'block' }} />
                {activeTab === 'checkout' ? 'Pagamento · PIX' : 'Reembolso · PIX'}
              </div>

              <div style={{ background: '#F7F8FA', border: '1px solid rgba(11,11,15,.06)', borderRadius: 13, padding: 14 }}>
                <div style={{ fontSize: 12, fontWeight: 700, color: 'rgba(11,11,15,.45)', textTransform: 'uppercase', letterSpacing: '.04em' }}>Subtotal</div>
                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginTop: 8 }}>
                  <span className="syn-display" style={{ fontSize: 26, fontWeight: 800, color: '#0B0B0F' }}>289,00</span>
                  <span style={{ display: 'inline-flex', alignItems: 'center', gap: 6, background: '#fff', border: '1px solid rgba(11,11,15,.08)', borderRadius: 999, padding: '5px 11px', fontSize: 12.5, fontWeight: 700, color: '#0B0B0F' }}>
                    <span style={{ width: 16, height: 16, borderRadius: '50%', background: '#16A34A', display: 'block' }} />BRL
                  </span>
                </div>
                <div style={{ fontSize: 11.5, color: 'rgba(11,11,15,.4)', fontWeight: 600, marginTop: 5 }}>3 itens no carrinho</div>
              </div>

              <div style={{ display: 'flex', justifyContent: 'center', margin: '-9px 0' }}>
                <span style={{ width: 30, height: 30, borderRadius: '50%', background: '#fff', border: '1px solid rgba(11,11,15,.08)', display: 'flex', alignItems: 'center', justifyContent: 'center', boxShadow: '0 4px 12px rgba(11,11,15,.08)', position: 'relative', zIndex: 2 }}>
                  <svg width="15" height="15" viewBox="0 0 24 24" fill="none"><path d="M12 4v16M6 14l6 6 6-6" stroke="#6C7BFF" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round"/></svg>
                </span>
              </div>

              <div style={{ background: '#F7F8FA', border: '1px solid rgba(11,11,15,.06)', borderRadius: 13, padding: 14 }}>
                <div style={{ fontSize: 12, fontWeight: 700, color: 'rgba(11,11,15,.45)', textTransform: 'uppercase', letterSpacing: '.04em' }}>Total a pagar</div>
                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginTop: 8 }}>
                  <span className="syn-display" style={{ fontSize: 26, fontWeight: 800, color: '#0B0B0F' }}>312,90</span>
                  <span style={{ display: 'inline-flex', alignItems: 'center', gap: 6, background: '#fff', border: '1px solid rgba(11,11,15,.08)', borderRadius: 999, padding: '5px 11px', fontSize: 12.5, fontWeight: 700, color: '#0B0B0F' }}>
                    <span style={{ width: 16, height: 16, borderRadius: '50%', background: 'linear-gradient(135deg,#6C7BFF,#8C98FF)', display: 'block' }} />+ frete
                  </span>
                </div>
                <div style={{ fontSize: 11.5, color: 'rgba(11,11,15,.4)', fontWeight: 600, marginTop: 5 }}>Entrega estimada · 2 dias</div>
              </div>

              <button onClick={handlePay} className="syn-btn" style={{ marginTop: 16, border: 'none', cursor: 'pointer', width: '100%', background: payDone ? 'linear-gradient(135deg,#16A34A,#0f8a3e)' : 'linear-gradient(135deg,#6C7BFF,#5563e0)', color: '#fff', fontFamily: "'Manrope',sans-serif", fontSize: 14.5, fontWeight: 700, padding: '14px 0', borderRadius: 12, boxShadow: payDone ? '0 10px 26px rgba(22,163,74,.4)' : '0 10px 26px rgba(108,123,255,.4)', transition: 'all .3s ease' }}>
                {payDone ? 'Pagamento aprovado  ✓' : (activeTab === 'checkout' ? 'Finalizar pagamento' : 'Emitir reembolso')}
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* SOLUTION CARDS */}
      <section style={{ position: 'relative', zIndex: 5, padding: '0 clamp(20px,5vw,64px) 30px' }}>
        <div style={{ maxWidth: 1100, margin: '0 auto 34px', textAlign: 'center' }}>
          <h2 className="syn-display" style={{ fontSize: 'clamp(28px,3.4vw,42px)', fontWeight: 800, letterSpacing: '-.03em', margin: 0, color: '#0B0B0F' }}>Quatro frentes, um só painel</h2>
          <p style={{ maxWidth: 520, margin: '14px auto 0', fontSize: 17, lineHeight: 1.6, color: 'rgba(11,11,15,.55)', fontWeight: 500 }}>Cada solução conectada à anterior — como contas, saldos e extratos de uma plataforma financeira.</p>
        </div>
        <div className="syn-grid-2" style={{ display: 'grid', gridTemplateColumns: 'repeat(2,1fr)', gap: 24, maxWidth: 1100, margin: '0 auto' }}>
          {solutionCards.map(({ bg, shadow, icon, pct, title, desc, metricLabel, metricVal, linePath }) => (
            <div key={title} className="reveal" style={{ background: '#fff', border: '1px solid rgba(11,11,15,0.06)', borderRadius: 24, padding: 30, boxShadow: '0 16px 44px rgba(11,11,15,0.05)' }}>
              <div style={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between' }}>
                <div style={{ width: 50, height: 50, borderRadius: 14, background: bg, display: 'flex', alignItems: 'center', justifyContent: 'center', boxShadow: shadow }}>
                  <svg width="24" height="24" viewBox="0 0 24 24" fill="none">{icon}</svg>
                </div>
                <span style={{ display: 'inline-flex', alignItems: 'center', gap: 4, fontSize: 13, fontWeight: 700, color: '#16A34A', background: 'rgba(22,163,74,.08)', padding: '5px 11px', borderRadius: 999 }}>
                  <svg width="12" height="12" viewBox="0 0 24 24" fill="none"><path d="M5 14l7-7 7 7" stroke="#16A34A" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round"/></svg>
                  {pct}
                </span>
              </div>
              <h3 className="syn-display" style={{ fontSize: 23, fontWeight: 700, margin: '20px 0 0', color: '#0B0B0F' }}>{title}</h3>
              <p style={{ fontSize: 15.5, lineHeight: 1.6, color: 'rgba(11,11,15,0.6)', margin: '10px 0 0' }}>{desc}</p>
              <div style={{ display: 'flex', alignItems: 'flex-end', justifyContent: 'space-between', marginTop: 20, paddingTop: 18, borderTop: '1px solid rgba(11,11,15,.06)' }}>
                <div>
                  <div style={{ fontSize: 12, fontWeight: 600, color: 'rgba(11,11,15,.45)' }}>{metricLabel}</div>
                  <div className="syn-display" style={{ fontSize: 22, fontWeight: 800, color: '#0B0B0F', marginTop: 3 }}>{metricVal}</div>
                </div>
                <svg width="90" height="34" viewBox="0 0 90 34" fill="none">
                  <path className="syn-draw" d={linePath} stroke="#6C7BFF" strokeWidth="2.4" strokeLinecap="round" fill="none" />
                </svg>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* CTA */}
      <section style={{ position: 'relative', zIndex: 5, background: '#0B0B0F', padding: '110px 32px 80px', overflow: 'hidden', textAlign: 'center', marginTop: 70 }}>
        <div className="syn-orb" style={{ position: 'absolute', top: -100, left: '50%', transform: 'translateX(-50%)', width: 860, height: 560, background: 'radial-gradient(ellipse at center,rgba(108,123,255,.38),transparent 65%)', filter: 'blur(60px)', pointerEvents: 'none', animation: 'synDrift3 22s ease-in-out infinite' }} />
        <div style={{ position: 'relative', zIndex: 2, maxWidth: 720, margin: '0 auto' }}>
          <h2 className="syn-display" style={{ fontSize: 'clamp(34px,4.6vw,60px)', lineHeight: 1.04, fontWeight: 800, letterSpacing: '-.035em', margin: 0, color: '#fff' }}>
            Pronto para escalar<br />seu negócio?
          </h2>
          <TransitionLink to="/comecar" className="syn-cta syn-cta-dk" style={{ marginTop: 36, background: '#fff', color: '#0B0B0F', fontSize: 15.5, fontWeight: 700, padding: '11px 11px 11px 28px', boxShadow: '0 16px 50px rgba(108,123,255,.4)' }}>
            Começar com a Synapse
            <span className="syn-cta-icon">
              <svg width="15" height="15" viewBox="0 0 24 24" fill="none"><path d="M5 12h14M13 6l6 6-6 6" stroke="#0B0B0F" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"/></svg>
            </span>
          </TransitionLink>
        </div>
      </section>
      <Footer />
    </div>
  )
}
