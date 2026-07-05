import { useEffect } from 'react'
import { Routes, Route, useLocation } from 'react-router-dom'
import Lenis from 'lenis'
import PageVeil from './components/PageVeil'
import Home from './pages/Home'
import Solucoes from './pages/Solucoes'
import Processo from './pages/Processo'
import Resultados from './pages/Resultados'
import Sobre from './pages/Sobre'
import Entrar from './pages/Entrar'
import ComecarAgora from './pages/ComecarAgora'

// Scroll suave global — ativo em todas as páginas exceto Home (que tem Lenis próprio)
function GlobalLenis() {
  const { pathname } = useLocation()
  useEffect(() => {
    if (pathname === '/') return
    const lenis = new Lenis({ lerp: 0.1, smoothWheel: true })
    let raf: number
    const loop = (time: number) => {
      lenis.raf(time)
      raf = requestAnimationFrame(loop)
    }
    raf = requestAnimationFrame(loop)
    return () => {
      cancelAnimationFrame(raf)
      lenis.destroy()
    }
  }, [pathname])
  return null
}

export default function App() {
  return (
    <>
      <GlobalLenis />
      <PageVeil />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/solucoes" element={<Solucoes />} />
        <Route path="/processo" element={<Processo />} />
        <Route path="/resultados" element={<Resultados />} />
        <Route path="/sobre" element={<Sobre />} />
        <Route path="/entrar" element={<Entrar />} />
        <Route path="/comecar" element={<ComecarAgora />} />
      </Routes>
    </>
  )
}
