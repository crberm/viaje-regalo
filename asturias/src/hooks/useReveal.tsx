import { createElement, useEffect, useRef, useState } from 'react'
import type { CSSProperties, ReactNode } from 'react'

type Tag = 'div' | 'section' | 'p' | 'h2' | 'h3' | 'span' | 'li' | 'figure' | 'blockquote'

interface RevealProps {
  children: ReactNode
  as?: Tag
  delay?: number
  variant?: 'up' | 'fade' | 'left' | 'right' | 'scale'
  className?: string
  style?: CSSProperties
}

/** Hace aparecer el contenido de forma suave al entrar en pantalla. */
export function Reveal({ children, as = 'div', delay = 0, variant = 'up', className = '', style }: RevealProps) {
  const ref = useRef<HTMLElement | null>(null)
  const [seen, setSeen] = useState(false)

  useEffect(() => {
    const el = ref.current
    if (!el) return
    if (!('IntersectionObserver' in window)) {
      setSeen(true)
      return
    }
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setSeen(true)
          io.disconnect()
        }
      },
      { threshold: 0.12, rootMargin: '0px 0px -5% 0px' },
    )
    io.observe(el)
    return () => io.disconnect()
  }, [])

  return createElement(
    as,
    {
      ref,
      className: `rv rv-${variant} ${seen ? 'in' : ''} ${className}`.trim(),
      style: { transitionDelay: `${delay}ms`, ...style },
    },
    children,
  )
}

/** Mueve ligeramente un elemento al hacer scroll para dar sensación de profundidad. */
export function useParallax<T extends HTMLElement>(speed = 0.12) {
  const ref = useRef<T | null>(null)
  useEffect(() => {
    const el = ref.current
    const host = el?.parentElement
    if (!el || !host || speed === 0) return
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    let raf = 0
    const update = () => {
      raf = 0
      const r = host.getBoundingClientRect()
      if (r.bottom < -100 || r.top > window.innerHeight + 100) return
      const offset = (r.top + r.height / 2 - window.innerHeight / 2) * speed
      el.style.transform = `translate3d(0, ${offset.toFixed(1)}px, 0) scale(1.16)`
    }
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(update)
    }
    update()
    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', onScroll)
    return () => {
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('resize', onScroll)
      if (raf) cancelAnimationFrame(raf)
    }
  }, [speed])
  return ref
}
