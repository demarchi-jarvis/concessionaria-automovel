'use client'

import { ReactNode, useRef, useEffect } from 'react'
import { motion } from 'framer-motion'
import Link from 'next/link'
import { cn } from '@/lib/utils'
import { gsap } from 'gsap'

interface ButtonProps {
  children: ReactNode
  variant?: 'primary' | 'outline' | 'ghost'
  size?: 'sm' | 'md' | 'lg'
  magnetic?: boolean
  href?: string
  onClick?: () => void
  className?: string
  disabled?: boolean
  type?: 'button' | 'submit' | 'reset'
  'aria-label'?: string
}

const variants = {
  primary:
    'bg-gradient-action text-white shadow-card hover:shadow-glow-action focus-visible:ring-2 focus-visible:ring-action focus-visible:ring-offset-2 focus-visible:ring-offset-background',
  outline:
    'bg-transparent border border-border text-text-inverted hover:bg-white/5 focus-visible:ring-2 focus-visible:ring-border focus-visible:ring-offset-2 focus-visible:ring-offset-background',
  ghost:
    'bg-transparent text-text-secondary hover:text-text-inverted hover:bg-white/5',
}

const sizes = {
  sm: 'h-9 px-4 text-sm gap-1.5',
  md: 'h-11 px-6 text-base gap-2',
  lg: 'h-14 px-8 text-base gap-2.5 min-w-[180px]',
}

export function Button({
  children,
  variant = 'primary',
  size = 'md',
  magnetic = false,
  href,
  onClick,
  className,
  disabled,
  type = 'button',
  'aria-label': ariaLabel,
}: ButtonProps) {
    const innerRef = useRef<HTMLElement>(null)

    // Magnetic effect
    useEffect(() => {
      if (!magnetic || !innerRef.current) return
      const el = innerRef.current

      const mediaQuery = window.matchMedia('(hover: hover) and (pointer: fine)')
      if (!mediaQuery.matches) return

      const ctx = gsap.context(() => {
        const onMove = (e: MouseEvent) => {
          const rect = el.getBoundingClientRect()
          const cx = rect.left + rect.width / 2
          const cy = rect.top + rect.height / 2
          const dx = e.clientX - cx
          const dy = e.clientY - cy
          const dist = Math.sqrt(dx * dx + dy * dy)
          if (dist < 48) {
            const s = ((48 - dist) / 48) * 0.4
            gsap.to(el, { x: dx * s, y: dy * s, duration: 0.4, ease: 'power2.out' })
          }
        }
        const onLeave = () => {
          gsap.to(el, { x: 0, y: 0, duration: 0.7, ease: 'elastic.out(1, 0.4)' })
        }
        document.addEventListener('mousemove', onMove)
        el.addEventListener('mouseleave', onLeave)
        return () => {
          document.removeEventListener('mousemove', onMove)
          el.removeEventListener('mouseleave', onLeave)
        }
      })
      return () => ctx.revert()
    }, [magnetic])

    const classes = cn(
      'relative inline-flex items-center justify-center rounded-xl font-sans font-medium',
      'transition-all duration-300 ease-spring',
      'select-none touch-target',
      variants[variant],
      sizes[size],
      disabled && 'opacity-50 pointer-events-none',
      className
    )

    const motionProps = {
      whileTap: { scale: 0.97 },
      transition: { duration: 0.15, ease: 'easeOut' as const },
    }

    if (href) {
      return (
        <motion.div {...motionProps} style={{ display: 'inline-flex' }}>
          <Link
            href={href}
            ref={innerRef as React.RefObject<HTMLAnchorElement>}
            className={classes}
            aria-label={ariaLabel}
          >
            {children}
          </Link>
        </motion.div>
      )
    }

    return (
      <motion.button
        {...motionProps}
        ref={innerRef as React.RefObject<HTMLButtonElement>}
        type={type}
        onClick={onClick}
        disabled={disabled}
        className={classes}
        aria-label={ariaLabel}
      >
        {children}
      </motion.button>
    )
}
