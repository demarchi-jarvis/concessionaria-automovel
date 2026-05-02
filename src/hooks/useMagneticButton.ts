'use client'

import { useRef, useEffect, RefObject } from 'react'
import { gsap } from 'gsap'
import { useMediaQuery } from './useMediaQuery'

export function useMagneticButton<T extends HTMLElement>(
  radius = 40
): RefObject<T | null> {
  const ref = useRef<T>(null)
  const isMouse = useMediaQuery('(hover: hover) and (pointer: fine)')

  useEffect(() => {
    const el = ref.current
    if (!el || !isMouse) return

    const ctx = gsap.context(() => {
      const onMouseMove = (e: MouseEvent) => {
        const rect = el.getBoundingClientRect()
        const cx = rect.left + rect.width / 2
        const cy = rect.top + rect.height / 2
        const dx = e.clientX - cx
        const dy = e.clientY - cy
        const dist = Math.sqrt(dx * dx + dy * dy)

        if (dist < radius) {
          const strength = ((radius - dist) / radius) * 0.45
          gsap.to(el, {
            x: dx * strength,
            y: dy * strength,
            duration: 0.4,
            ease: 'power2.out',
          })
        }
      }

      const onMouseLeave = () => {
        gsap.to(el, {
          x: 0,
          y: 0,
          duration: 0.7,
          ease: 'elastic.out(1, 0.4)',
        })
      }

      el.addEventListener('mousemove', onMouseMove)
      el.addEventListener('mouseleave', onMouseLeave)
      document.addEventListener('mousemove', onMouseMove)

      return () => {
        el.removeEventListener('mousemove', onMouseMove)
        el.removeEventListener('mouseleave', onMouseLeave)
        document.removeEventListener('mousemove', onMouseMove)
      }
    })

    return () => ctx.revert()
  }, [isMouse, radius])

  return ref
}
