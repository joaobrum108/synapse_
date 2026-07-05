import { useEffect, useRef } from 'react'
import { useLocation } from 'react-router-dom'

export default function PageVeil() {
  const veilRef = useRef<HTMLDivElement>(null)
  const location = useLocation()

  useEffect(() => {
    const veil = veilRef.current
    if (!veil) return
    veil.style.opacity = '0'
    veil.style.pointerEvents = 'none'
  }, [location])

  return (
    <div
      ref={veilRef}
      id="pageVeil"
      className="page-veil"
      style={{ opacity: 0, pointerEvents: 'none' }}
    />
  )
}
