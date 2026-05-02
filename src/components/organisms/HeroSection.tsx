'use client'

import { useRef, useEffect } from 'react'
import { motion } from 'framer-motion'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { useGSAP } from '@gsap/react'
import { ChevronDown, Zap, Gauge, Timer, Shield } from 'lucide-react'
import { Button } from '@/components/atoms/Button'

gsap.registerPlugin(ScrollTrigger, useGSAP)

const SPECS = [
  { icon: Timer, label: '0–100 km/h', value: '7.4', suffix: 's', detail: 'Aceleração' },
  { icon: Gauge, label: 'Velocidade Máx', value: '210', suffix: 'km/h', detail: 'Top Speed' },
  { icon: Zap, label: 'Potência Máx', value: '222', suffix: 'cv', detail: 'Cavalos' },
  { icon: Shield, label: 'Garantia', value: '3', suffix: 'anos', detail: 'Assistência 24h' },
]

export function HeroSection() {
  const sectionRef = useRef<HTMLElement>(null)
  const bgRef = useRef<HTMLDivElement>(null)
  const titleRef = useRef<HTMLHeadingElement>(null)
  const scrollIndicatorRef = useRef<HTMLDivElement>(null)

  // Mouse parallax (desktop only)
  useEffect(() => {
    const mq = window.matchMedia('(hover: hover) and (pointer: fine)')
    if (!mq.matches) return

    const onMouseMove = (e: MouseEvent) => {
      const x = (e.clientX / window.innerWidth - 0.5) * 25
      const y = (e.clientY / window.innerHeight - 0.5) * 12
      gsap.to(bgRef.current, { x, y, duration: 1.5, ease: 'power2.out' })
    }
    window.addEventListener('mousemove', onMouseMove)
    return () => window.removeEventListener('mousemove', onMouseMove)
  }, [])

  useGSAP(() => {
    const ctx = gsap.context(() => {
      const lines = titleRef.current?.querySelectorAll('.hero-line')
      if (!lines) return

      // Initial hide
      gsap.set(lines, { yPercent: 115 })

      // Title reveal with stagger
      const tl = gsap.timeline({ delay: 0.2 })
      tl.to(lines, {
        yPercent: 0,
        duration: 1.0,
        stagger: 0.1,
        ease: 'power4.out',
      })

      // Parallax scroll
      gsap.to(bgRef.current, {
        yPercent: 25,
        ease: 'none',
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top top',
          end: 'bottom top',
          scrub: true,
        },
      })

      // Scroll indicator fades away on scroll
      gsap.to(scrollIndicatorRef.current, {
        opacity: 0,
        y: -10,
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top top',
          end: '12% top',
          scrub: true,
        },
      })
    }, sectionRef)

    return () => ctx.revert()
  }, { scope: sectionRef })

  return (
    <section
      ref={sectionRef}
      id="home"
      className="relative min-h-[100dvh] flex items-center overflow-hidden bg-navy-900"
    >
      {/* ── Background layer ── */}
      <div
        ref={bgRef}
        className="absolute inset-[-8%] w-[116%] h-[116%] will-change-transform"
      >
        {/* Gradient base */}
        <div className="absolute inset-0 bg-gradient-to-br from-navy-950 via-navy-900 to-navy-800" />

        {/* Dot grid texture */}
        <div
          className="absolute inset-0 opacity-[0.18]"
          style={{
            backgroundImage: 'radial-gradient(circle, rgba(37,99,235,0.5) 1px, transparent 1px)',
            backgroundSize: '36px 36px',
          }}
        />

        {/* Diagonal rule lines */}
        {[...Array(6)].map((_, i) => (
          <div
            key={i}
            className="absolute h-px bg-gradient-to-r from-transparent via-action/20 to-transparent pointer-events-none"
            style={{
              width: '180%',
              top: `${8 + i * 15}%`,
              left: '-40%',
              transform: 'rotate(-8deg)',
            }}
          />
        ))}

        {/* Glowing orbs */}
        <div
          className="absolute top-1/4 right-1/3 w-[480px] h-[480px] rounded-full pointer-events-none"
          style={{
            background: 'radial-gradient(circle at center, rgba(37,99,235,0.18) 0%, transparent 70%)',
            filter: 'blur(60px)',
          }}
        />
        <div
          className="absolute bottom-1/4 left-1/4 w-[300px] h-[300px] rounded-full pointer-events-none"
          style={{
            background: 'radial-gradient(circle at center, rgba(59,130,246,0.12) 0%, transparent 70%)',
            filter: 'blur(80px)',
          }}
        />
      </div>

      {/* ── Bottom fade overlay ── */}
      <div className="absolute inset-x-0 bottom-0 h-48 bg-gradient-to-t from-navy-900 to-transparent pointer-events-none" />

      {/* ── Left vignette ── */}
      <div className="absolute inset-y-0 left-0 w-24 bg-gradient-to-r from-navy-950/60 to-transparent pointer-events-none" />

      {/* ── Content ── */}
      <div className="relative z-10 container mx-auto px-4 sm:px-6 lg:px-8 pt-28 pb-20">
        <div className="max-w-5xl mx-auto">

          {/* Eyebrow */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
            className="flex items-center gap-3 mb-8"
          >
            <div className="w-8 h-px bg-action" />
            <span className="font-mono text-tech-sm text-action uppercase tracking-[0.2em]">
              Concessionária Premium
            </span>
            <div className="flex items-center gap-1.5">
              <span className="w-1.5 h-1.5 rounded-full bg-action animate-pulse-dot" />
              <span className="font-mono text-tech-sm text-text-muted">Estoque Disponível</span>
            </div>
          </motion.div>

          {/* ── GSAP Title (masked lines) ── */}
          <h1
            ref={titleRef}
            className="font-serif leading-none mb-8 text-5xl sm:text-6xl lg:text-[5rem]"
          >
            <div className="overflow-hidden">
              <span className="hero-line block text-surface">
                Cada Detalhe
              </span>
            </div>
            <div className="overflow-hidden">
              <span className="hero-line block text-surface">
                Faz a{' '}
                <em className="not-italic text-action">Diferença.</em>
              </span>
            </div>
          </h1>

          {/* Subtitle */}
          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.7, ease: [0.16, 1, 0.3, 1] }}
            className="font-sans text-body-xl text-text-muted max-w-xl mb-10 leading-relaxed"
          >
            Toyota, Honda e Volkswagen selecionados com excelência técnica.
            Financiamento facilitado, garantia de procedência e entrega rápida.
          </motion.p>

          {/* CTA buttons */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.9, ease: [0.16, 1, 0.3, 1] }}
            className="flex flex-col xs:flex-row gap-4 mb-20"
          >
            <Button variant="primary" size="lg" href="#estoque" magnetic>
              Ver Estoque Completo
            </Button>
            <Button variant="outline" size="lg" href="#contato">
              Falar com Consultor
            </Button>
          </motion.div>

          {/* ── Quick Specs ── */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 1.1, ease: [0.16, 1, 0.3, 1] }}
            className="grid grid-cols-2 sm:grid-cols-4 gap-6 pt-8 border-t border-white/10"
          >
            {SPECS.map((spec, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 1.15 + i * 0.07, duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
                className="group"
              >
                <div className="flex items-center gap-2 mb-1.5">
                  <spec.icon
                    size={14}
                    strokeWidth={1}
                    className="text-action opacity-60 group-hover:opacity-100 transition-opacity duration-300"
                  />
                  <span className="font-mono text-tech-sm text-text-muted uppercase tracking-widest">
                    {spec.detail}
                  </span>
                </div>
                <div className="flex items-baseline gap-1">
                  <CounterNumber value={spec.value} delay={1.2 + i * 0.1} />
                  <span className="font-mono text-sm text-action">{spec.suffix}</span>
                </div>
                <p className="font-mono text-tech-sm text-text-muted mt-0.5">{spec.label}</p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </div>

      {/* ── Scroll indicator ── */}
      <div
        ref={scrollIndicatorRef}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2"
      >
        <span className="font-mono text-tech-sm text-text-muted uppercase tracking-[0.2em]">Scroll</span>
        <motion.div
          animate={{ y: [0, 6, 0] }}
          transition={{ duration: 1.4, repeat: Infinity, ease: 'easeInOut' }}
        >
          <ChevronDown size={18} strokeWidth={1} className="text-text-muted" />
        </motion.div>
      </div>
    </section>
  )
}

// Animated number counter using Framer Motion
function CounterNumber({ value, delay }: { value: string; delay: number }) {
  const isDecimal = value.includes('.')
  const numValue = parseFloat(value)
  const ref = useRef<HTMLSpanElement>(null)
  const hasAnimated = useRef(false)

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !hasAnimated.current) {
          hasAnimated.current = true
          const el = ref.current
          if (!el) return
          const ctx = gsap.context(() => {
            const obj = { val: 0 }
            gsap.to(obj, {
              val: numValue,
              duration: 2,
              delay: delay * 0.3,
              ease: 'power2.out',
              onUpdate: () => {
                el.textContent = isDecimal
                  ? obj.val.toFixed(1)
                  : Math.round(obj.val).toString()
              },
            })
          })
          return () => ctx.revert()
        }
      },
      { threshold: 0.5 }
    )
    if (ref.current) observer.observe(ref.current)
    return () => observer.disconnect()
  }, [numValue, delay, isDecimal])

  return (
    <span
      ref={ref}
      className="font-serif text-display-sm text-surface"
    >
      0
    </span>
  )
}
