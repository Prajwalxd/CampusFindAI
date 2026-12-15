'use client'

import { useEffect, useRef, useState, useSyncExternalStore } from 'react'
import { cn } from '@/lib/utils'

export type RevealDirection = 'up' | 'down' | 'left' | 'right' | 'fade' | 'scale'

interface RevealProps {
  children: React.ReactNode
  className?: string
  /** Stagger delay in milliseconds */
  delay?: number
  direction?: RevealDirection
  /** Re-animate every time the element scrolls into view (default: fire once) */
  once?: boolean
  /** IntersectionObserver root margin, e.g. '0px 0px -10% 0px' */
  rootMargin?: string
  /** IntersectionObserver threshold (default: 0.15) */
  threshold?: number
}

/**
 * Scroll-reveal wrapper. Content stays visible to no-JS / SSR consumers
 * (hidden state only applies when the `.js` class is set on <html>),
 * fires once, and is reduced to a gentle fade under prefers-reduced-motion.
 */
const subscribeReducedMotion = (callback: () => void) => {
  const mq = window.matchMedia('(prefers-reduced-motion: reduce)')
  mq.addEventListener('change', callback)
  return () => mq.removeEventListener('change', callback)
}

export function Reveal({
  children,
  className,
  delay = 0,
  direction = 'up',
  once = true,
  rootMargin = '0px 0px -10% 0px',
  threshold = 0.15,
}: RevealProps) {
  const ref = useRef<HTMLDivElement>(null)
  const [isIntersected, setIsIntersected] = useState(false)
  const prefersReducedMotion = useSyncExternalStore(
    subscribeReducedMotion,
    () => window.matchMedia('(prefers-reduced-motion: reduce)').matches,
    () => false
  )
  const isVisible = isIntersected || prefersReducedMotion

  useEffect(() => {
    const el = ref.current
    if (!el || prefersReducedMotion) return

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setIsIntersected(true)
            if (once) observer.unobserve(el)
          }
        })
      },
      { threshold, rootMargin }
    )

    observer.observe(el)
    return () => observer.disconnect()
  }, [once, rootMargin, threshold, prefersReducedMotion])

  return (
    <div
      ref={ref}
      data-direction={direction === 'up' ? undefined : direction}
      className={cn('reveal-init', isVisible && 'is-visible', className)}
      style={delay ? { transitionDelay: `${delay}ms` } : undefined}
    >
      {children}
    </div>
  )
}
