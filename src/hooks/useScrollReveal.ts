import { useEffect } from 'react'

export function useScrollReveal(selector = '.reveal') {
  useEffect(() => {
    const els = Array.from(document.querySelectorAll<HTMLElement>(selector))
    if (els.length === 0) return

    // Prepara todos os elementos com estado inicial oculto
    els.forEach((el, i) => {
      el.style.opacity = '0'
      el.style.transform = 'translateY(34px)'
      el.style.filter = 'blur(8px)'
      const d = (i % 4) * 0.07
      el.style.transition = [
        `opacity .8s cubic-bezier(.22,.61,.36,1) ${d}s`,
        `transform .8s cubic-bezier(.22,.61,.36,1) ${d}s`,
        `filter .8s ease ${d}s`,
      ].join(', ')
    })

    // Double-RAF: garante que o browser pinte opacity:0 antes do IO disparar,
    // fazendo inclusive elementos já visíveis animarem ao entrar na tela.
    let io: IntersectionObserver | null = null
    const raf = requestAnimationFrame(() => {
      requestAnimationFrame(() => {
        io = new IntersectionObserver(
          (entries) => {
            entries.forEach((en) => {
              if (en.isIntersecting) {
                const t = en.target as HTMLElement
                t.style.opacity = '1'
                t.style.transform = 'none'
                t.style.filter = 'none'
                io?.unobserve(t)
              }
            })
          },
          { threshold: 0.1, rootMargin: '0px 0px -4% 0px' }
        )
        els.forEach((el) => io!.observe(el))
      })
    })

    return () => {
      cancelAnimationFrame(raf)
      io?.disconnect()
      // Reseta estilos para que próxima montagem comece do zero
      els.forEach((el) => {
        el.style.opacity = ''
        el.style.transform = ''
        el.style.filter = ''
        el.style.transition = ''
      })
    }
  }, [selector])
}
