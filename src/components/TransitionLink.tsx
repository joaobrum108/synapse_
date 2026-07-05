import { useNavigate } from 'react-router-dom'
import type { CSSProperties, MouseEvent, ReactNode } from 'react'

interface Props {
  to: string
  className?: string
  style?: CSSProperties
  children: ReactNode
}

export default function TransitionLink({ to, className, style, children }: Props) {
  const navigate = useNavigate()

  function handleClick(e: MouseEvent<HTMLAnchorElement>) {
    e.preventDefault()
    const veil = document.getElementById('pageVeil')
    if (veil) {
      veil.style.opacity = '1'
      veil.style.pointerEvents = 'all'
    }
    setTimeout(() => navigate(to), 520)
  }

  return (
    <a href={to} className={className} style={style} onClick={handleClick}>
      {children}
    </a>
  )
}
