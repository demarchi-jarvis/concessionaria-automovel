'use client'

import { useEffect, useRef } from 'react'
import { gsap } from 'gsap'
import { useMediaQuery } from '@/hooks/useMediaQuery'

export function CustomCursor() {
  const dotRef = useRef<HTMLDivElement>(null)
  const ringRef = useRef<HTMLDivElement>(null)
  const isMouse = useMediaQuery('(hover: hover) and (pointer: fine)')

  useEffect(() => {
    if (!isMouse) return

    const dot = dotRef.current
    const ring = ringRef.current
    if (!dot || !ring) return

    const ctx = gsap.context(() => {
      let label = ''

      const onMove = (e: MouseEvent) => {
        gsap.to(dot, { x: e.clientX, y: e.clientY, duration: 0.08, ease: 'none' })
        gsap.to(ring, { x: e.clientX, y: e.clientY, duration: 0.45, ease: 'power3.out' })
      }

      const onEnterLink = () => {
        gsap.to(ring, { scale: 1.8, opacity: 0.5, duration: 0.3, ease: 'power2.out' })
        gsap.to(dot, { scale: 0.5, duration: 0.3 })
      }
      const onLeaveLink = () => {
        gsap.to(ring, { scale: 1, opacity: 0.25, duration: 0.3, ease: 'power2.out' })
        gsap.to(dot, { scale: 1, duration: 0.3 })
      }

      const onEnterCar = (e: Event) => {
        label = (e.currentTarget as HTMLElement).dataset.cursorLabel || 'VER'
        if (dot) dot.textContent = label
        gsap.to(dot, {
          scale: 4,
          backgroundColor: '#2563EB',
          color: '#F8FAFC',
          borderColor: 'transparent',
          duration: 0.4,
          ease: 'power2.out',
        })
        gsap.to(ring, { scale: 0, opacity: 0, duration: 0.3 })
      }

      const onLeaveCar = () => {
        if (dot) dot.textContent = ''
        gsap.to(dot, {
          scale: 1,
          backgroundColor: 'transparent',
          color: 'transparent',
          borderColor: '#2563EB',
          duration: 0.4,
          ease: 'power2.out',
        })
        gsap.to(ring, { scale: 1, opacity: 0.25, duration: 0.3 })
      }

      window.addEventListener('mousemove', onMove)

      const links = document.querySelectorAll('a, button')
      const cars = document.querySelectorAll('[data-cursor="car"]')

      links.forEach((el) => {
        el.addEventListener('mouseenter', onEnterLink)
        el.addEventListener('mouseleave', onLeaveLink)
      })
      cars.forEach((el) => {
        el.addEventListener('mouseenter', onEnterCar)
        el.addEventListener('mouseleave', onLeaveCar)
      })

      return () => {
        window.removeEventListener('mousemove', onMove)
        links.forEach((el) => {
          el.removeEventListener('mouseenter', onEnterLink)
          el.removeEventListener('mouseleave', onLeaveLink)
        })
        cars.forEach((el) => {
          el.removeEventListener('mouseenter', onEnterCar)
          el.removeEventListener('mouseleave', onLeaveCar)
        })
      }
    })

    return () => ctx.revert()
  }, [isMouse])

  if (!isMouse) return null

  return (
    <>
      {/* Dot */}
      <div
        ref={dotRef}
        className="fixed top-0 left-0 z-[9999] pointer-events-none -translate-x-1/2 -translate-y-1/2
          w-4 h-4 rounded-full border border-action bg-transparent
          text-[6px] font-mono font-bold flex items-center justify-center
          mix-blend-difference"
        style={{ willChange: 'transform' }}
      />
      {/* Ring */}
      <div
        ref={ringRef}
        className="fixed top-0 left-0 z-[9998] pointer-events-none -translate-x-1/2 -translate-y-1/2
          w-8 h-8 rounded-full bg-action/25 opacity-25"
        style={{ willChange: 'transform' }}
      />
    </>
  )
}
