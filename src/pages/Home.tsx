import { useEffect, useRef } from 'react'
import gsap from 'gsap'
import Lenis from 'lenis'
import Navbar from '../components/Navbar'
import Footer from '../components/Footer'
import TransitionLink from '../components/TransitionLink'

export default function Home() {
  const phoneWrapRef = useRef<HTMLDivElement>(null)
  const phoneRef = useRef<HTMLDivElement>(null)
  const connectRef = useRef<HTMLElement>(null)
  const csTrackRef = useRef<HTMLDivElement>(null)
  const rafRef = useRef<number>(0)
  const phoneReadyRef = useRef(false)

  useEffect(() => {
    window.scrollTo(0, 0)

    // --- geometry ---
    const vh = window.innerHeight
    let BASE_SCALE = Math.max(0.5, Math.min(0.82, (vh * 0.72) / 608))
    const phoneTopPx = Math.max(vh * 0.78, 620)
    let BASE_Y = Math.round(phoneTopPx + (608 * BASE_SCALE) / 2 - vh / 2)

    const phoneWrap = phoneWrapRef.current
    if (!phoneWrap) return

    gsap.set(phoneWrap, { transformOrigin: '0px 0px', x: 0, y: BASE_Y, scale: BASE_SCALE, opacity: 1 })

    // --- hero entrance (fromTo evita bug do StrictMode que trava opacity em 0) ---
    const heroEls = document.querySelectorAll<HTMLElement>('.syn-hero-content > *')
    gsap.killTweensOf(heroEls)
    gsap.killTweensOf(phoneWrap)
    heroEls.forEach((el) => { el.style.opacity = '1'; el.style.transform = '' })
    gsap.fromTo(heroEls,
      { y: 30, opacity: 0 },
      { y: 0, opacity: 1, duration: 0.9, stagger: 0.08, ease: 'power3.out', delay: 0.15 }
    )
    gsap.fromTo(phoneWrap,
      { opacity: 0, scale: BASE_SCALE * 0.9 },
      { opacity: 1, scale: BASE_SCALE, duration: 1.0, ease: 'power3.out', delay: 0.35 }
    )

    setTimeout(() => { phoneReadyRef.current = true }, 1400)

    // --- Lenis smooth scroll ---
    const lenis = new Lenis({ lerp: 0.09, wheelMultiplier: 1, smoothWheel: true })

    // --- scroll scene loop ---
    const inOut = (t: number) => (t < 0.5 ? 2 * t * t : 1 - Math.pow(-2 * t + 2, 2) / 2)

    function updateScene() {
      const connect = connectRef.current
      if (!phoneWrap || !connect) return
      const vw = window.innerWidth
      const cvh = window.innerHeight
      const cr = connect.getBoundingClientRect()
      const tp = Math.min(1, Math.max(0, (cvh - cr.top) / cvh))
      const ep = Math.min(1, Math.max(0, (cvh * 0.55 - cr.bottom) / (cvh * 0.6)))

      if (!phoneReadyRef.current) return

      const land = { x: Math.min(vw * 0.205, 320), y: 0, scale: 0.74 }
      const te = inOut(tp)
      const x = land.x * te
      const y = BASE_Y + (land.y - BASE_Y) * te
      const scale = BASE_SCALE + (land.scale - BASE_SCALE) * te
      gsap.set(phoneWrap, { x, y, scale, opacity: 1 - ep })

      const cards = document.querySelectorAll<HTMLElement>('.syn-fcard')
      cards.forEach((c, i) => {
        let o = (tp - (0.40 + i * 0.045)) / 0.16
        o = o < 0 ? 0 : o > 1 ? 1 : o
        o *= (1 - ep)
        c.style.opacity = String(o)
        c.style.transform = `translateY(${(26 * (1 - o)).toFixed(1)}px)`
        c.style.filter = `blur(${(12 * (1 - o)).toFixed(1)}px)`
      })

      const badges = document.querySelectorAll<HTMLElement>('.syn-badge')
      badges.forEach((b, i) => {
        let o = (tp - (0.02 + i * 0.035)) / 0.13
        o = o < 0 ? 0 : o > 1 ? 1 : o
        o *= (1 - ep)
        b.style.opacity = String(o)
        const dir = i % 2 === 0 ? -1 : 1
        b.style.transform = `translate(${(dir * 18 * (1 - o)).toFixed(1)}px,${(16 * (1 - o)).toFixed(1)}px)`
        b.style.filter = `blur(${(9 * (1 - o)).toFixed(1)}px)`
      })
    }

    const loop = (time: number) => {
      lenis.raf(time)
      updateScene()
      rafRef.current = requestAnimationFrame(loop)
    }
    rafRef.current = requestAnimationFrame(loop)

    // --- resize ---
    const onResize = () => {
      const vh2 = window.innerHeight
      BASE_SCALE = Math.max(0.5, Math.min(0.82, (vh2 * 0.72) / 608))
      const pt2 = Math.max(vh2 * 0.78, 620)
      BASE_Y = Math.round(pt2 + (608 * BASE_SCALE) / 2 - vh2 / 2)
    }
    window.addEventListener('resize', onResize)

    // --- phone tilt ---
    const phone = phoneRef.current
    let raf2: number | null = null
    const onTiltMove = (e: PointerEvent) => {
      if (raf2) return
      raf2 = requestAnimationFrame(() => {
        raf2 = null
        if (!phone) return
        const cx = window.innerWidth / 2, cy = window.innerHeight / 2
        const dx = (e.clientX - cx) / cx, dy = (e.clientY - cy) / cy
        phone.style.transform = `perspective(1100px) rotateY(${(dx * 7).toFixed(2)}deg) rotateX(${(-dy * 6).toFixed(2)}deg)`
      })
    }
    const onTiltLeave = () => { if (phone) phone.style.transform = 'perspective(1100px) rotateY(0deg) rotateX(0deg)' }
    window.addEventListener('pointermove', onTiltMove)
    window.addEventListener('pointerleave', onTiltLeave)

    // --- intersection observer reveals ---
    const revealGroups = [
      [...document.querySelectorAll('.syn-reveal')],
      [...document.querySelectorAll('#csTrack > *')],
      [...document.querySelectorAll('#testimonials .t-card')],
    ]
    revealGroups.forEach((els) => els.forEach((el, i) => {
      const e = el as HTMLElement
      if (!e.dataset.synPrepped) {
        e.style.opacity = '0'
        e.style.transform = 'translateY(34px)'
        e.style.filter = 'blur(8px)'
        e.style.transition = `opacity .85s cubic-bezier(.22,.61,.36,1) ${i * 0.08}s, transform .85s cubic-bezier(.22,.61,.36,1) ${i * 0.08}s, filter .85s ease ${i * 0.08}s`
        e.style.willChange = 'opacity, transform'
        e.dataset.synPrepped = '1'
      }
    }))
    const revealIO = new IntersectionObserver((entries) => {
      entries.forEach((en) => {
        if (en.isIntersecting) {
          const t = en.target as HTMLElement
          t.style.opacity = '1'
          t.style.transform = 'translateY(0)'
          t.style.filter = 'blur(0px)'
          revealIO.unobserve(t)
        }
      })
    }, { threshold: 0.12, rootMargin: '0px 0px -6% 0px' })
    revealGroups.forEach((els) => els.forEach((el) => revealIO.observe(el)))

    // --- drag carousel ---
    const track = csTrackRef.current
    if (track) {
      let down = false, startX = 0, startScroll = 0, moved = false
      const onDown = (e: PointerEvent) => {
        down = true; moved = false; startX = e.clientX; startScroll = track.scrollLeft
        track.style.cursor = 'grabbing'; track.style.scrollSnapType = 'none'
      }
      const onMove = (e: PointerEvent) => {
        if (!down) return
        const dx = e.clientX - startX
        if (Math.abs(dx) > 4) moved = true
        track.scrollLeft = startScroll - dx
      }
      const onUp = () => {
        if (!down) return
        down = false; track.style.cursor = 'grab'
        setTimeout(() => { track.style.scrollSnapType = 'x mandatory' }, 60)
      }
      const onClick = (e: MouseEvent) => { if (moved) e.preventDefault() }
      track.addEventListener('pointerdown', onDown)
      window.addEventListener('pointermove', onMove)
      window.addEventListener('pointerup', onUp)
      track.addEventListener('click', onClick, true)

      return () => {
        cancelAnimationFrame(rafRef.current)
        lenis.destroy()
        gsap.killTweensOf(heroEls)
        gsap.killTweensOf(phoneWrap)
        heroEls.forEach((el) => { el.style.opacity = '1'; el.style.transform = '' })
        window.removeEventListener('resize', onResize)
        window.removeEventListener('pointermove', onTiltMove)
        window.removeEventListener('pointerleave', onTiltLeave)
        revealIO.disconnect()
        track.removeEventListener('pointerdown', onDown)
        window.removeEventListener('pointermove', onMove)
        window.removeEventListener('pointerup', onUp)
        track.removeEventListener('click', onClick, true)
      }
    }

    return () => {
      cancelAnimationFrame(rafRef.current)
      lenis.destroy()
      gsap.killTweensOf(heroEls)
      gsap.killTweensOf(phoneWrap)
      heroEls.forEach((el) => { el.style.opacity = '1'; el.style.transform = '' })
      window.removeEventListener('resize', onResize)
      window.removeEventListener('pointermove', onTiltMove)
      window.removeEventListener('pointerleave', onTiltLeave)
      revealIO.disconnect()
    }
  }, [])

  return (
    <div style={{ position: 'relative', width: '100%', overflow: 'hidden', background: '#F7F8FA' }}>
      <Navbar />

      {/* FIXED PHONE STAGE */}
      <div id="phoneStage" style={{ position: 'fixed', inset: 0, zIndex: 5, pointerEvents: 'none', willChange: 'transform' }}>
        <div ref={phoneWrapRef} id="phoneWrap" style={{ position: 'absolute', left: '50%', top: '50%', willChange: 'transform' }}>

          {/* Glass cards */}
          <div className="syn-fcard" style={{ position: 'absolute', left: -208, top: 24, opacity: 0, display: 'flex', alignItems: 'center', gap: 11, padding: '13px 16px', borderRadius: 18, background: 'rgba(255,255,255,0.62)', backdropFilter: 'blur(18px)', WebkitBackdropFilter: 'blur(18px)', border: '1px solid rgba(255,255,255,0.7)', boxShadow: '0 18px 50px rgba(11,11,15,0.10)', whiteSpace: 'nowrap' }}>
            <div style={{ width: 34, height: 34, borderRadius: 11, background: 'linear-gradient(135deg,#6C7BFF,#8C98FF)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
              <svg width="17" height="17" viewBox="0 0 24 24" fill="none"><path d="M3 6.5l9 6 9-6M3 6.5v11h18v-11M3 6.5h18" stroke="#fff" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round"/></svg>
            </div>
            <div><div style={{ fontSize: 13.5, fontWeight: 700, color: '#0B0B0F' }}>E-mail marketing</div><div style={{ fontSize: 11.5, fontWeight: 600, color: '#6C7BFF' }}>Ativo · 24 fluxos</div></div>
          </div>

          <div className="syn-fcard" style={{ position: 'absolute', left: -184, bottom: 46, opacity: 0, display: 'flex', alignItems: 'center', gap: 11, padding: '13px 16px', borderRadius: 18, background: 'rgba(255,255,255,0.62)', backdropFilter: 'blur(18px)', WebkitBackdropFilter: 'blur(18px)', border: '1px solid rgba(255,255,255,0.7)', boxShadow: '0 18px 50px rgba(11,11,15,0.10)', whiteSpace: 'nowrap' }}>
            <div style={{ width: 34, height: 34, borderRadius: 11, background: '#0B0B0F', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
              <svg width="17" height="17" viewBox="0 0 24 24" fill="none"><path d="M3 3v18h18M7 14l3-4 4 3 5-7" stroke="#6C7BFF" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round"/></svg>
            </div>
            <div><div style={{ fontSize: 13.5, fontWeight: 700, color: '#0B0B0F' }}>Funis inteligentes</div><div style={{ fontSize: 11.5, fontWeight: 600, color: '#0B0B0F', opacity: 0.5 }}>+38% intenção</div></div>
          </div>

          <div className="syn-fcard" style={{ position: 'absolute', right: -128, top: -12, opacity: 0, display: 'flex', alignItems: 'center', gap: 11, padding: '13px 16px', borderRadius: 18, background: 'rgba(255,255,255,0.62)', backdropFilter: 'blur(18px)', WebkitBackdropFilter: 'blur(18px)', border: '1px solid rgba(255,255,255,0.7)', boxShadow: '0 18px 50px rgba(11,11,15,0.10)', whiteSpace: 'nowrap' }}>
            <div style={{ width: 34, height: 34, borderRadius: 11, background: 'linear-gradient(135deg,#0B0B0F,#2a2a3a)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
              <svg width="17" height="17" viewBox="0 0 24 24" fill="none"><circle cx="9" cy="8" r="3.2" stroke="#fff" strokeWidth="1.8"/><path d="M3.5 19c0-3 2.5-5 5.5-5s5.5 2 5.5 5M16 11l2 2 4-4" stroke="#6C7BFF" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"/></svg>
            </div>
            <div><div style={{ fontSize: 13.5, fontWeight: 700, color: '#0B0B0F' }}>Integração CRM</div><div style={{ fontSize: 11.5, fontWeight: 600, color: '#0B0B0F', opacity: 0.5 }}>Tempo real</div></div>
          </div>

          <div className="syn-fcard" style={{ position: 'absolute', right: -150, top: 120, opacity: 0, display: 'flex', alignItems: 'center', gap: 11, padding: '13px 16px', borderRadius: 18, background: 'rgba(255,255,255,0.62)', backdropFilter: 'blur(18px)', WebkitBackdropFilter: 'blur(18px)', border: '1px solid rgba(255,255,255,0.7)', boxShadow: '0 18px 50px rgba(11,11,15,0.10)', whiteSpace: 'nowrap' }}>
            <div style={{ width: 34, height: 34, borderRadius: 11, background: 'linear-gradient(135deg,#6C7BFF,#8C98FF)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
              <svg width="17" height="17" viewBox="0 0 24 24" fill="none"><path d="M5 7h14M5 12h14M5 17h9" stroke="#fff" strokeWidth="1.9" strokeLinecap="round"/></svg>
            </div>
            <div><div style={{ fontSize: 13.5, fontWeight: 700, color: '#0B0B0F' }}>Gestão de pedidos</div><div style={{ fontSize: 11.5, fontWeight: 600, color: '#0B0B0F', opacity: 0.5 }}>1.204 hoje</div></div>
          </div>

          <div className="syn-fcard" style={{ position: 'absolute', right: -112, bottom: 30, opacity: 0, display: 'flex', alignItems: 'center', gap: 11, padding: '13px 16px', borderRadius: 18, background: 'rgba(255,255,255,0.62)', backdropFilter: 'blur(18px)', WebkitBackdropFilter: 'blur(18px)', border: '1px solid rgba(255,255,255,0.7)', boxShadow: '0 18px 50px rgba(11,11,15,0.10)', whiteSpace: 'nowrap' }}>
            <div style={{ width: 34, height: 34, borderRadius: 11, background: '#0B0B0F', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
              <svg width="17" height="17" viewBox="0 0 24 24" fill="none"><path d="M4 19V9M10 19V5M16 19v-7M22 19H2" stroke="#6C7BFF" strokeWidth="1.9" strokeLinecap="round"/></svg>
            </div>
            <div><div style={{ fontSize: 13.5, fontWeight: 700, color: '#0B0B0F' }}>Análises</div><div style={{ fontSize: 11.5, fontWeight: 600, color: '#0B0B0F', opacity: 0.5 }}>+24% no mês</div></div>
          </div>

          {/* Badges */}
          <div className="syn-badge" style={{ position: 'absolute', left: -372, top: -150, opacity: 0, display: 'flex', alignItems: 'center', gap: 9, padding: '9px 14px', borderRadius: 999, background: 'rgba(255,255,255,0.68)', backdropFilter: 'blur(16px)', WebkitBackdropFilter: 'blur(16px)', border: '1px solid rgba(255,255,255,0.7)', boxShadow: '0 12px 34px rgba(11,11,15,0.10)', whiteSpace: 'nowrap' }}>
            <span style={{ width: 24, height: 24, borderRadius: '50%', background: 'rgba(22,163,74,0.14)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}><svg width="13" height="13" viewBox="0 0 24 24" fill="none"><path d="M5 13l4 4L19 7" stroke="#16A34A" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"/></svg></span>
            <span style={{ fontSize: 13, fontWeight: 700, color: '#0B0B0F' }}>Pagamento aprovado</span>
          </div>

          <div className="syn-badge" style={{ position: 'absolute', right: -296, top: -186, opacity: 0, display: 'flex', alignItems: 'center', gap: 8, padding: '9px 14px', borderRadius: 999, background: 'rgba(255,255,255,0.68)', backdropFilter: 'blur(16px)', WebkitBackdropFilter: 'blur(16px)', border: '1px solid rgba(255,255,255,0.7)', boxShadow: '0 12px 34px rgba(11,11,15,0.10)', whiteSpace: 'nowrap' }}>
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none"><path d="M5 14l7-7 7 7" stroke="#16A34A" strokeWidth="2.8" strokeLinecap="round" strokeLinejoin="round"/></svg>
            <span style={{ fontSize: 13, fontWeight: 700, color: '#0B0B0F' }}>+R$ 2.480</span>
          </div>

          <div className="syn-badge" style={{ position: 'absolute', left: -336, top: 96, opacity: 0, display: 'flex', alignItems: 'center', gap: 9, padding: '9px 14px', borderRadius: 999, background: 'rgba(255,255,255,0.68)', backdropFilter: 'blur(16px)', WebkitBackdropFilter: 'blur(16px)', border: '1px solid rgba(255,255,255,0.7)', boxShadow: '0 12px 34px rgba(11,11,15,0.10)', whiteSpace: 'nowrap' }}>
            <span style={{ width: 8, height: 8, borderRadius: '50%', background: '#6C7BFF', boxShadow: '0 0 0 3px rgba(108,123,255,0.22)' }} />
            <span style={{ fontSize: 13, fontWeight: 700, color: '#0B0B0F' }}>Novo cliente</span>
          </div>

          <div className="syn-badge" style={{ position: 'absolute', right: -278, top: 150, opacity: 0, display: 'flex', alignItems: 'center', gap: 9, padding: '9px 14px', borderRadius: 999, background: 'rgba(255,255,255,0.68)', backdropFilter: 'blur(16px)', WebkitBackdropFilter: 'blur(16px)', border: '1px solid rgba(255,255,255,0.7)', boxShadow: '0 12px 34px rgba(11,11,15,0.10)', whiteSpace: 'nowrap' }}>
            <span style={{ width: 24, height: 24, borderRadius: '50%', background: 'rgba(108,123,255,0.14)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}><svg width="13" height="13" viewBox="0 0 24 24" fill="none"><path d="M4 19V9M10 19V5M16 19v-7" stroke="#6C7BFF" strokeWidth="2.4" strokeLinecap="round"/></svg></span>
            <span style={{ fontSize: 13, fontWeight: 700, color: '#0B0B0F' }}>Conversão 6,8%</span>
          </div>

          <div className="syn-badge" style={{ position: 'absolute', left: -300, bottom: -96, opacity: 0, display: 'flex', alignItems: 'center', gap: 9, padding: '9px 14px', borderRadius: 999, background: 'rgba(255,255,255,0.68)', backdropFilter: 'blur(16px)', WebkitBackdropFilter: 'blur(16px)', border: '1px solid rgba(255,255,255,0.7)', boxShadow: '0 12px 34px rgba(11,11,15,0.10)', whiteSpace: 'nowrap' }}>
            <span style={{ width: 24, height: 24, borderRadius: '50%', background: 'rgba(108,123,255,0.14)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}><svg width="13" height="13" viewBox="0 0 24 24" fill="none"><path d="M3 9h18M3 9l1.5-4h15L21 9M3 9v9a1 1 0 001 1h16a1 1 0 001-1V9" stroke="#6C7BFF" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/></svg></span>
            <span style={{ fontSize: 13, fontWeight: 700, color: '#0B0B0F' }}>Carrinho recuperado</span>
          </div>

          <div className="syn-badge" style={{ position: 'absolute', right: -250, bottom: -70, opacity: 0, display: 'flex', alignItems: 'center', gap: 8, padding: '9px 14px', borderRadius: 999, background: 'rgba(255,255,255,0.68)', backdropFilter: 'blur(16px)', WebkitBackdropFilter: 'blur(16px)', border: '1px solid rgba(255,255,255,0.7)', boxShadow: '0 12px 34px rgba(11,11,15,0.10)', whiteSpace: 'nowrap' }}>
            <span style={{ width: 8, height: 8, borderRadius: '50%', background: '#16A34A', boxShadow: '0 0 0 3px rgba(22,163,74,0.2)' }} />
            <span style={{ fontSize: 13, fontWeight: 700, color: '#0B0B0F' }}>3 fluxos ativos</span>
          </div>

          {/* The phone */}
          <div ref={phoneRef} id="thePhone" style={{ position: 'relative', zIndex: 1, width: 300, height: 608, marginLeft: -150, marginTop: -304, borderRadius: 50, background: '#0B0B0F', padding: 11, boxShadow: '0 50px 110px rgba(11,11,15,0.32),0 10px 30px rgba(108,123,255,0.18),inset 0 0 0 2px rgba(255,255,255,0.06)', animation: 'synPhoneFloat 7s ease-in-out infinite' }}>
            <div style={{ position: 'relative', width: '100%', height: '100%', borderRadius: 40, background: 'linear-gradient(170deg,#101018 0%,#0B0B0F 60%)', overflow: 'hidden' }}>
              <div style={{ position: 'absolute', top: 13, left: '50%', transform: 'translateX(-50%)', width: 96, height: 28, background: '#000', borderRadius: 999, zIndex: 5 }} />
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '16px 22px 8px', color: '#fff' }}>
                <span style={{ fontSize: 13, fontWeight: 600 }}>9:41</span>
                <div style={{ display: 'flex', gap: 6, alignItems: 'center', opacity: 0.9 }}>
                  <svg width="17" height="11" viewBox="0 0 17 11" fill="none"><rect x="0" y="6" width="3" height="5" rx="1" fill="#fff"/><rect x="4.5" y="4" width="3" height="7" rx="1" fill="#fff"/><rect x="9" y="2" width="3" height="9" rx="1" fill="#fff"/><rect x="13.5" y="0" width="3" height="11" rx="1" fill="#fff"/></svg>
                  <svg width="16" height="11" viewBox="0 0 16 11" fill="none"><path d="M8 2.5C5.5 2.5 3.3 3.5 1.7 5L8 11l6.3-6C12.7 3.5 10.5 2.5 8 2.5z" fill="#fff"/></svg>
                  <div style={{ width: 22, height: 11, border: '1px solid rgba(255,255,255,.5)', borderRadius: 3, padding: 1.5 }}><div style={{ width: '75%', height: '100%', background: '#fff', borderRadius: 1 }} /></div>
                </div>
              </div>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '10px 20px 14px' }}>
                <div>
                  <div style={{ fontSize: 11, color: 'rgba(255,255,255,.45)', fontWeight: 600 }}>Bom dia</div>
                  <div className="syn-display" style={{ fontSize: 17, color: '#fff', fontWeight: 700 }}>Synapse</div>
                </div>
                <div style={{ width: 36, height: 36, borderRadius: '50%', background: 'linear-gradient(135deg,#6C7BFF,#8C98FF)', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#fff', fontWeight: 700, fontSize: 13 }}>S</div>
              </div>
              <div style={{ margin: '0 16px', padding: 18, borderRadius: 22, background: 'linear-gradient(135deg,#6C7BFF 0%,#5562e8 100%)', boxShadow: '0 16px 36px rgba(108,123,255,0.4)', position: 'relative', overflow: 'hidden' }}>
                <div style={{ position: 'absolute', right: -30, top: -30, width: 120, height: 120, borderRadius: '50%', background: 'rgba(255,255,255,0.12)' }} />
                <div style={{ position: 'absolute', top: 0, left: 0, width: 60, height: '100%', background: 'linear-gradient(90deg,transparent,rgba(255,255,255,0.28),transparent)', animation: 'synSheen 4.5s ease-in-out infinite' }} />
                <div style={{ fontSize: 12, color: 'rgba(255,255,255,.8)', fontWeight: 600 }}>Faturamento do mês</div>
                <div style={{ display: 'flex', alignItems: 'flex-end', gap: 8, marginTop: 4 }}>
                  <span className="syn-display" style={{ fontSize: 30, color: '#fff', fontWeight: 800, letterSpacing: '-0.02em' }}>R$146.738</span>
                  <span style={{ fontSize: 12, color: '#fff', fontWeight: 700, background: 'rgba(255,255,255,0.2)', padding: '2px 7px', borderRadius: 8, marginBottom: 6 }}>+18%</span>
                </div>
                <svg width="100%" height="42" viewBox="0 0 240 42" preserveAspectRatio="none" style={{ marginTop: 10 }}>
                  <polyline className="syn-draw" points="0,34 30,28 60,30 90,18 120,22 150,12 180,16 210,6 240,9" fill="none" stroke="#fff" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" opacity="0.95" />
                </svg>
              </div>
              <div style={{ padding: '16px 16px 0', display: 'flex', flexDirection: 'column', gap: 9 }}>
                {[
                  { icon: <path d="M5 7h14M5 12h14M5 17h9" stroke="#6C7BFF" strokeWidth="2" strokeLinecap="round"/>, label: 'Novos pedidos', sub: 'Últimas 24h', val: '1.204', delay: '0s,0.2s', green: false },
                  { icon: <path d="M12 3v4M12 17v4M3 12h4M17 12h4M6 6l2.5 2.5M15.5 15.5L18 18M18 6l-2.5 2.5M8.5 15.5L6 18" stroke="#6C7BFF" strokeWidth="2" strokeLinecap="round"/>, label: 'Automação de clientes', sub: '24 fluxos ativos', val: '●', delay: '0.12s,0.9s', green: true },
                  { icon: <path d="M22 2L11 13M22 2l-7 20-4-9-9-4 20-7z" stroke="#6C7BFF" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>, label: 'Campanha enviada', sub: 'Coleção Verão', val: '48.2k', delay: '0.24s,1.6s', green: false },
                  { icon: <path d="M4 19V9M10 19V5M16 19v-7" stroke="#6C7BFF" strokeWidth="2" strokeLinecap="round"/>, label: 'Taxa de conversão', sub: 'vs. semana passada', val: '6.8%', delay: '0.36s,2.3s', green: false },
                ].map(({ icon, label, sub, val, delay, green }) => (
                  <div key={label} className="syn-row" style={{ animationDelay: delay, display: 'flex', alignItems: 'center', gap: 12, padding: '12px 14px', borderRadius: 16, background: 'rgba(255,255,255,0.05)', border: '1px solid rgba(255,255,255,0.06)' }}>
                    <div style={{ width: 32, height: 32, borderRadius: 10, background: 'rgba(108,123,255,0.18)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                      <svg width="16" height="16" viewBox="0 0 24 24" fill="none">{icon}</svg>
                    </div>
                    <div style={{ flex: 1 }}>
                      <div style={{ fontSize: 13, color: '#fff', fontWeight: 600 }}>{label}</div>
                      <div style={{ fontSize: 11, color: 'rgba(255,255,255,.4)' }}>{sub}</div>
                    </div>
                    <div style={{ fontSize: green ? 12 : 15, color: green ? '#6CFFB0' : '#fff', fontWeight: 700, animation: green ? 'synPulse 1.8s ease-in-out infinite' : undefined }}>{val}</div>
                  </div>
                ))}
              </div>
            </div>
          </div>

        </div>
      </div>

      {/* HERO */}
      <section id="hero" style={{ position: 'relative', minHeight: '100vh', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'flex-start', padding: '150px 24px 0', overflow: 'hidden' }}>
        <div style={{ position: 'absolute', top: -280, left: '50%', transform: 'translateX(-50%)', width: 1100, height: 760, background: 'radial-gradient(ellipse at center,rgba(255,255,255,0.95) 0%,rgba(232,234,240,0.4) 40%,transparent 70%)', filter: 'blur(20px)', zIndex: 0, pointerEvents: 'none' }} />
        <div className="syn-orb" style={{ position: 'absolute', top: 40, left: '8%', width: 520, height: 520, background: 'radial-gradient(circle,rgba(108,123,255,0.32) 0%,transparent 65%)', filter: 'blur(70px)', zIndex: 0, pointerEvents: 'none', animation: 'synDrift1 18s ease-in-out infinite' }} />
        <div className="syn-orb" style={{ position: 'absolute', top: 120, right: '6%', width: 560, height: 560, background: 'radial-gradient(circle,rgba(108,123,255,0.22) 0%,transparent 65%)', filter: 'blur(80px)', zIndex: 0, pointerEvents: 'none', animation: 'synDrift2 22s ease-in-out infinite' }} />
        <div className="syn-orb" style={{ position: 'absolute', bottom: '6%', left: '34%', width: 420, height: 420, background: 'radial-gradient(circle,rgba(108,123,255,0.16) 0%,transparent 66%)', filter: 'blur(80px)', zIndex: 0, pointerEvents: 'none', animation: 'synDrift3 26s ease-in-out infinite' }} />

        {/* Particles */}
        <div style={{ position: 'absolute', inset: 0, zIndex: 1, pointerEvents: 'none', overflow: 'hidden' }}>
          {[
            { l: '14%', t: '62%', s: 7, d: 0 }, { l: '26%', t: '74%', s: 5, d: 1.5 },
            { l: '62%', t: '70%', s: 6, d: 0.8 }, { l: '78%', t: '66%', s: 5, d: 2.4 },
            { l: '46%', t: '78%', s: 4, d: 3.2 }, { l: '88%', t: '72%', s: 6, d: 1.9 },
            { l: '34%', t: '68%', s: 5, d: 0.4 },
          ].map(({ l, t, s, d }, i) => (
            <span key={i} className="syn-particle" style={{ position: 'absolute', left: l, top: t, width: s, height: s, borderRadius: '50%', background: 'rgba(108,123,255,0.5)', animation: `synParticle ${9 + i}s linear infinite ${d}s` }} />
          ))}
        </div>

        <div className="syn-display syn-bgword" style={{ position: 'absolute', bottom: '6%', left: '50%', transform: 'translateX(-50%)', fontSize: '25vw', fontWeight: 800, lineHeight: 1, letterSpacing: '-0.04em', whiteSpace: 'nowrap', zIndex: 1, pointerEvents: 'none', userSelect: 'none' }}>Synapse</div>

        <div className="syn-hero-content" style={{ position: 'relative', zIndex: 10, textAlign: 'center', maxWidth: 1280 }}>
          <div style={{ display: 'inline-flex', alignItems: 'center', gap: 8, padding: '7px 15px', borderRadius: 999, background: 'rgba(255,255,255,0.7)', border: '1px solid rgba(11,11,15,0.06)', backdropFilter: 'blur(10px)', fontSize: 13, fontWeight: 600, color: '#0B0B0F', marginBottom: 30, boxShadow: '0 4px 14px rgba(11,11,15,0.04)' }}>
            <span style={{ width: 7, height: 7, borderRadius: '50%', background: '#6C7BFF', boxShadow: '0 0 0 3px rgba(108,123,255,0.2)' }} />Infraestrutura de crescimento para o e-commerce moderno
          </div>
          <h1 className="syn-display" style={{ fontSize: 'clamp(40px,6.4vw,84px)', lineHeight: 1.02, fontWeight: 800, letterSpacing: '-0.035em', margin: 0, color: '#0B0B0F' }}>
            Escale seu negócio.<br />Automatize suas vendas.<br />
            <span className="syn-grad">Cresça com inteligência.</span>
          </h1>
          <p style={{ maxWidth: 560, margin: '26px auto 0', fontSize: 'clamp(16px,1.3vw,19px)', lineHeight: 1.6, color: 'rgba(11,11,15,0.6)', fontWeight: 500 }}>
            A Synapse transforma pequenos negócios em ecossistemas digitais de alta conversão, com e-commerce sob medida, automação e jornadas de compra estratégicas.
          </p>
          <div style={{ display: 'flex', gap: 14, justifyContent: 'center', marginTop: 36, flexWrap: 'wrap' }}>
            <TransitionLink to="/comecar" className="syn-btn" style={{ textDecoration: 'none', display: 'inline-flex', alignItems: 'center', gap: 9, background: '#0B0B0F', color: '#fff', fontSize: 15.5, fontWeight: 600, padding: '15px 26px', borderRadius: 999, boxShadow: '0 12px 30px rgba(11,11,15,0.22)' }}>
              Começar agora
              <svg width="17" height="17" viewBox="0 0 24 24" fill="none"><path d="M5 12h14M13 6l6 6-6 6" stroke="#fff" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/></svg>
            </TransitionLink>
            <a href="#cases" className="syn-btn" style={{ textDecoration: 'none', display: 'inline-flex', alignItems: 'center', gap: 9, background: 'rgba(255,255,255,0.7)', color: '#0B0B0F', fontSize: 15.5, fontWeight: 600, padding: '15px 26px', borderRadius: 999, border: '1px solid rgba(11,11,15,0.1)', backdropFilter: 'blur(10px)' }}>Ver cases</a>
          </div>
        </div>
      </section>

      {/* Spacer */}
      <div id="travelSpacer" style={{ height: '60vh' }} />

      {/* SECTION 2 — CONNECTED */}
      <section ref={connectRef} id="connect" style={{ position: 'relative', minHeight: '140vh', display: 'flex', alignItems: 'center', padding: '80px clamp(20px,5vw,64px)', overflow: 'hidden' }}>
        <div className="syn-orb" style={{ position: 'absolute', bottom: -200, left: -100, width: 600, height: 600, background: 'radial-gradient(circle,rgba(108,123,255,0.16) 0%,transparent 65%)', filter: 'blur(80px)', zIndex: 0, pointerEvents: 'none', animation: 'synDrift2 24s ease-in-out infinite' }} />
        <div className="syn-orb" style={{ position: 'absolute', top: -120, right: -80, width: 520, height: 520, background: 'radial-gradient(circle,rgba(108,123,255,0.14) 0%,transparent 66%)', filter: 'blur(80px)', zIndex: 0, pointerEvents: 'none', animation: 'synDrift1 28s ease-in-out infinite' }} />
        <div style={{ position: 'relative', zIndex: 10, maxWidth: 430 }}>
          <div className="syn-reveal" style={{ display: 'inline-flex', alignItems: 'center', gap: 8, padding: '6px 13px', borderRadius: 999, background: '#0B0B0F', color: '#fff', fontSize: 12.5, fontWeight: 600, marginBottom: 22 }}>Soluções</div>
          <h2 className="syn-display syn-reveal" style={{ fontSize: 'clamp(34px,4.4vw,58px)', lineHeight: 1.05, fontWeight: 800, letterSpacing: '-0.03em', margin: 0, color: '#0B0B0F' }}>
            Seu negócio.<br />Conectado.<br /><span style={{ color: '#6C7BFF' }}>Inteligente.</span>
          </h2>
          <p className="syn-reveal" style={{ maxWidth: 440, margin: '24px 0 0', fontSize: 18, lineHeight: 1.6, color: 'rgba(11,11,15,0.6)', fontWeight: 500 }}>
            Cada ponto de contato é otimizado para criar experiências melhores e mais conversão — do primeiro clique à recompra.
          </p>
          <div className="syn-reveal" style={{ display: 'flex', gap: 'clamp(18px,4vw,38px)', marginTop: 40 }}>
            {[{ val: '5×', label: 'lançamento mais rápido' }, { val: '98%', label: 'retenção' }, { val: '+240%', label: 'receita média' }].map(({ val, label }) => (
              <div key={val}>
                <div className="syn-display" style={{ fontSize: 'clamp(26px,5vw,38px)', fontWeight: 800, color: '#0B0B0F', letterSpacing: '-0.02em' }}>{val}</div>
                <div style={{ fontSize: 14, color: 'rgba(11,11,15,0.5)', fontWeight: 600, marginTop: 2 }}>{label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 3 — CASE STUDIES */}
      <section id="cases" style={{ position: 'relative', zIndex: 20, background: '#F7F8FA', padding: '120px 0 130px', overflow: 'hidden' }}>
        <div aria-hidden="true" style={{ position: 'absolute', inset: 0, zIndex: 0, pointerEvents: 'none', backgroundImage: 'radial-gradient(rgba(11,11,15,0.07) 1.3px,transparent 1.3px)', backgroundSize: '26px 26px', WebkitMaskImage: 'radial-gradient(ellipse 75% 65% at 50% 40%,#000 55%,transparent 100%)', maskImage: 'radial-gradient(ellipse 75% 65% at 50% 40%,#000 55%,transparent 100%)' }} />
        <div className="syn-orb" style={{ position: 'absolute', top: 60, right: -120, width: 560, height: 560, background: 'radial-gradient(circle,rgba(108,123,255,0.13) 0%,transparent 66%)', filter: 'blur(85px)', zIndex: 0, pointerEvents: 'none', animation: 'synDrift1 26s ease-in-out infinite' }} />
        <div style={{ position: 'relative', zIndex: 1, padding: '0 clamp(20px,5vw,64px)', display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', marginBottom: 48, flexWrap: 'wrap', gap: 20 }}>
          <div>
            <div style={{ display: 'inline-flex', alignItems: 'center', gap: 8, padding: '6px 13px', borderRadius: 999, background: '#0B0B0F', color: '#fff', fontSize: 12.5, fontWeight: 600, marginBottom: 18 }}>Resultados</div>
            <h2 className="syn-display" style={{ fontSize: 'clamp(32px,4vw,52px)', lineHeight: 1.05, fontWeight: 800, letterSpacing: '-0.03em', margin: 0, color: '#0B0B0F', maxWidth: 560 }}>
              Negócios reais.<br />Crescimento real.
            </h2>
          </div>
          <p style={{ fontSize: 15, color: 'rgba(11,11,15,0.45)', fontWeight: 600, display: 'flex', alignItems: 'center', gap: 8 }}>
            Arraste para explorar <svg width="20" height="20" viewBox="0 0 24 24" fill="none"><path d="M3 12h18M15 6l6 6-6 6M9 18l-6-6 6-6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/></svg>
          </p>
        </div>
        <div ref={csTrackRef} id="csTrack" className="cs-track" style={{ position: 'relative', zIndex: 1, display: 'flex', gap: 26, padding: '8px clamp(20px,5vw,64px) 30px', overflowX: 'auto', cursor: 'grab', scrollSnapType: 'x mandatory', msOverflowStyle: 'none', scrollbarWidth: 'none' }}>
          {[
            { sector: 'E-commerce · Moda', bg: 'linear-gradient(135deg,#0B0B0F,#2a2a3a)', glow: 'radial-gradient(circle at 75% 20%,rgba(108,123,255,0.5),transparent 55%)', name: 'Urban Wear', metric: '+287%', label: 'taxa de conversão', desc: 'Loja reconstruída e recuperação de carrinho automatizada triplicaram as finalizações em 90 dias.' },
            { sector: 'Alimentação · Delivery', bg: 'linear-gradient(135deg,#6C7BFF,#5562e8)', glow: 'radial-gradient(circle at 25% 25%,rgba(255,255,255,0.35),transparent 55%)', name: 'RegisPudim', metric: '+142%', label: 'pedidos online', desc: 'Uma jornada de pedido sem atrito e automação por SMS dobraram a recompra por cliente.' },
            { sector: 'Arte · Marketplace', bg: 'linear-gradient(135deg,#1a1a24,#3a3a52)', glow: 'radial-gradient(circle at 70% 30%,rgba(108,123,255,0.45),transparent 55%)', name: 'Galeria de Arte', metric: '+310%', label: 'vendas totais', desc: 'Lançamentos curados com sequências de e-mail no tempo certo transformaram visitantes em colecionadores fiéis.' },
          ].map(({ sector, bg, glow, name, metric, label, desc }) => (
            <div key={name} className="syn-cs-card" style={{ scrollSnapAlign: 'start', flex: '0 0 auto', width: 400, borderRadius: 28, overflow: 'hidden', background: '#fff', border: '1px solid rgba(11,11,15,0.06)', boxShadow: '0 24px 60px rgba(11,11,15,0.07)' }}>
              <div style={{ height: 200, background: bg, position: 'relative', display: 'flex', alignItems: 'flex-end', padding: 24 }}>
                <div style={{ position: 'absolute', inset: 0, background: glow }} />
                <span style={{ position: 'relative', color: '#fff', fontWeight: 700, fontSize: 13, letterSpacing: '0.06em', textTransform: 'uppercase', opacity: 0.85 }}>{sector}</span>
              </div>
              <div style={{ padding: '26px 26px 30px' }}>
                <h3 className="syn-display" style={{ fontSize: 24, fontWeight: 700, margin: 0, color: '#0B0B0F' }}>{name}</h3>
                <div className="syn-display" style={{ fontSize: 46, fontWeight: 800, color: '#6C7BFF', letterSpacing: '-0.02em', margin: '10px 0 4px' }}>{metric}</div>
                <div style={{ fontSize: 15, color: 'rgba(11,11,15,0.55)', fontWeight: 600 }}>{label}</div>
                <p style={{ fontSize: 14, lineHeight: 1.55, color: 'rgba(11,11,15,0.5)', margin: '16px 0 0' }}>{desc}</p>
              </div>
            </div>
          ))}
          <div style={{ scrollSnapAlign: 'start', flex: '0 0 auto', width: 400, borderRadius: 28, overflow: 'hidden', background: 'linear-gradient(160deg,#0B0B0F,#1a1a28)', border: '1px solid rgba(11,11,15,0.06)', boxShadow: '0 24px 60px rgba(11,11,15,0.07)', display: 'flex', flexDirection: 'column', justifyContent: 'center', padding: 40 }}>
            <h3 className="syn-display" style={{ fontSize: 26, fontWeight: 700, margin: 0, color: '#fff', lineHeight: 1.2 }}>Sua marca<br />pode ser a próxima.</h3>
            <TransitionLink to="/comecar" style={{ marginTop: 24, textDecoration: 'none', display: 'inline-flex', alignItems: 'center', gap: 9, background: '#6C7BFF', color: '#fff', fontSize: 15, fontWeight: 600, padding: '13px 22px', borderRadius: 999, width: 'fit-content' }}>
              Começar meu case<svg width="16" height="16" viewBox="0 0 24 24" fill="none"><path d="M5 12h14M13 6l6 6-6 6" stroke="#fff" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/></svg>
            </TransitionLink>
          </div>
        </div>
      </section>

      {/* SECTION 4 — TESTIMONIALS */}
      <section id="testimonials" style={{ position: 'relative', zIndex: 20, background: '#F7F8FA', padding: '40px clamp(20px,5vw,64px) 130px', overflow: 'hidden' }}>
        <div className="syn-orb" style={{ position: 'absolute', top: 0, left: '50%', transform: 'translateX(-50%)', width: 680, height: 520, background: 'radial-gradient(ellipse at center,rgba(108,123,255,0.12) 0%,transparent 68%)', filter: 'blur(85px)', zIndex: 0, pointerEvents: 'none', animation: 'synDrift3 28s ease-in-out infinite' }} />
        <div className="syn-display syn-bgword" aria-hidden="true" style={{ position: 'absolute', top: '-6%', left: '50%', transform: 'translateX(-50%)', fontSize: '34vw', fontWeight: 800, lineHeight: 0.8, zIndex: 0, pointerEvents: 'none', userSelect: 'none' }}>&rdquo;</div>
        <div style={{ position: 'relative', zIndex: 1, textAlign: 'center', maxWidth: 680, margin: '0 auto 56px' }}>
          <div style={{ display: 'inline-flex', alignItems: 'center', gap: 8, padding: '6px 13px', borderRadius: 999, background: '#0B0B0F', color: '#fff', fontSize: 12.5, fontWeight: 600, marginBottom: 18 }}>Amado por fundadores</div>
          <h2 className="syn-display" style={{ fontSize: 'clamp(32px,4vw,52px)', lineHeight: 1.05, fontWeight: 800, letterSpacing: '-0.03em', margin: 0, color: '#0B0B0F' }}>
            A escolha de quem<br />não aceita estagnar.
          </h2>
        </div>
        <div className="syn-grid-3" style={{ position: 'relative', zIndex: 1, display: 'grid', gridTemplateColumns: 'repeat(3,1fr)', gap: 24, maxWidth: 1180, margin: '0 auto' }}>
          {[
            { quote: '"A Synapse mudou completamente como vendemos online. É como ter um time de crescimento no piloto automático."', name: 'Marina Alves', role: 'Fundadora, Urban Wear', initial: 'M', bg: 'linear-gradient(135deg,#6C7BFF,#8C98FF)', dark: false },
            { quote: '"Dobramos os pedidos online em um único trimestre. Só as automações se pagaram em poucas semanas."', name: 'Régis Monteiro', role: 'Dono, RegisPudim', initial: 'R', bg: '#6C7BFF', dark: true },
            { quote: '"De um site parado a um ecossistema de verdade. Cada jornada de compra agora é intencional e mensurável."', name: 'Lucas Pereira', role: 'Diretor, Galeria de Arte', initial: 'L', bg: 'linear-gradient(135deg,#1a1a28,#3a3a52)', dark: false },
          ].map(({ quote, name, role, initial, bg, dark }) => (
            <div key={name} className="t-card" style={{ padding: 32, borderRadius: 26, background: dark ? '#0B0B0F' : '#fff', border: '1px solid rgba(11,11,15,0.06)', boxShadow: dark ? '0 16px 44px rgba(11,11,15,0.12)' : '0 16px 44px rgba(11,11,15,0.05)' }}>
              <p className="syn-display" style={{ fontSize: 20, lineHeight: 1.45, fontWeight: 600, color: dark ? '#fff' : '#0B0B0F', margin: '0 0 26px', letterSpacing: '-0.01em' }}>{quote}</p>
              <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
                <div style={{ width: 46, height: 46, borderRadius: '50%', background: bg, display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#fff', fontWeight: 700 }}>{initial}</div>
                <div>
                  <div style={{ fontSize: 15, fontWeight: 700, color: dark ? '#fff' : '#0B0B0F' }}>{name}</div>
                  <div style={{ fontSize: 13, color: dark ? 'rgba(255,255,255,0.5)' : 'rgba(11,11,15,0.5)', fontWeight: 600 }}>{role}</div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* FINAL CTA */}
      <section id="start" style={{ position: 'relative', zIndex: 20, background: '#0B0B0F', padding: '130px 32px 80px', overflow: 'hidden', textAlign: 'center' }}>
        <div className="syn-orb" style={{ position: 'absolute', top: -100, left: '50%', transform: 'translateX(-50%)', width: 900, height: 600, background: 'radial-gradient(ellipse at center,rgba(108,123,255,0.4) 0%,transparent 65%)', filter: 'blur(60px)', pointerEvents: 'none', animation: 'synDrift3 22s ease-in-out infinite' }} />
        <div className="syn-orb" style={{ position: 'absolute', bottom: -200, left: '20%', width: 500, height: 500, background: 'radial-gradient(circle,rgba(108,123,255,0.2) 0%,transparent 65%)', filter: 'blur(80px)', pointerEvents: 'none', animation: 'synDrift1 26s ease-in-out infinite' }} />
        <div style={{ position: 'absolute', inset: 0, zIndex: 1, pointerEvents: 'none', overflow: 'hidden' }}>
          {[{ l: '20%', t: '70%', d: 0 }, { l: '40%', t: '80%', d: 1.5 }, { l: '62%', t: '74%', d: 3 }, { l: '80%', t: '78%', d: 2.2 }, { l: '50%', t: '84%', d: 4.2 }].map(({ l, t, d }, i) => (
            <span key={i} className="syn-particle" style={{ position: 'absolute', left: l, top: t, width: 5, height: 5, borderRadius: '50%', background: 'rgba(108,123,255,0.55)', animation: `synParticle ${10 + i}s linear infinite ${d}s` }} />
          ))}
        </div>
        <div style={{ position: 'relative', zIndex: 2, maxWidth: 760, margin: '0 auto' }}>
          <h2 className="syn-display" style={{ fontSize: 'clamp(40px,5.6vw,76px)', lineHeight: 1.02, fontWeight: 800, letterSpacing: '-0.035em', margin: 0, color: '#fff' }}>
            Pronto para escalar<br />seu negócio?
          </h2>
          <p style={{ maxWidth: 480, margin: '24px auto 0', fontSize: 18, lineHeight: 1.6, color: 'rgba(255,255,255,0.55)', fontWeight: 500 }}>
            Junte-se aos negócios que transformam o tráfego do dia a dia em receita recorrente e automatizada.
          </p>
          <TransitionLink to="/comecar" className="syn-cta syn-cta-dk" style={{ marginTop: 40, background: '#fff', color: '#0B0B0F', fontSize: 15.5, fontWeight: 700, padding: '11px 11px 11px 28px', boxShadow: '0 16px 50px rgba(108,123,255,0.4)' }}>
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
