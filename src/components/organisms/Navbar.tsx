'use client'

import { useEffect, useRef, useState } from 'react'
import Link from 'next/link'
import { motion, AnimatePresence } from 'framer-motion'
import { Menu, X, Phone } from 'lucide-react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { Button } from '@/components/atoms/Button'
import { buildWhatsAppLink } from '@/lib/utils'

gsap.registerPlugin(ScrollTrigger)

const NAV_LINKS = [
  { label: 'Estoque', href: '#estoque' },
  { label: 'Marcas', href: '#marcas' },
  { label: 'Financiamento', href: '#financiamento' },
  { label: 'Contato', href: '#contato' },
]

export function Navbar() {
  const navRef = useRef<HTMLElement>(null)
  const [scrolled, setScrolled] = useState(false)
  const [mobileOpen, setMobileOpen] = useState(false)

  useEffect(() => {
    const ctx = gsap.context(() => {
      ScrollTrigger.create({
        start: 'top -80px',
        onEnter: () => setScrolled(true),
        onLeaveBack: () => setScrolled(false),
      })
    })
    return () => ctx.revert()
  }, [])

  // Close mobile menu on resize
  useEffect(() => {
    const onResize = () => {
      if (window.innerWidth >= 768) setMobileOpen(false)
    }
    window.addEventListener('resize', onResize)
    return () => window.removeEventListener('resize', onResize)
  }, [])

  return (
    <>
      <motion.header
        ref={navRef}
        animate={
          scrolled
            ? {
                backgroundColor: 'rgba(15, 23, 42, 0.85)',
                backdropFilter: 'blur(20px)',
                borderBottomColor: 'rgba(226, 232, 240, 0.1)',
                paddingTop: '0.625rem',
                paddingBottom: '0.625rem',
              }
            : {
                backgroundColor: 'rgba(15, 23, 42, 0)',
                backdropFilter: 'blur(0px)',
                borderBottomColor: 'transparent',
                paddingTop: '1.25rem',
                paddingBottom: '1.25rem',
              }
        }
        transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
        className="fixed top-0 inset-x-0 z-50 border-b"
        style={{ paddingTop: 'env(safe-area-inset-top, 1.25rem)' }}
      >
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-12">
            {/* Logo */}
            <Link href="/" className="flex items-center gap-2.5 group">
              <div className="flex items-center gap-1">
                <span className="w-2 h-2 rounded-full bg-action animate-pulse-dot" />
                <span className="w-1.5 h-1.5 rounded-full bg-action/50" />
              </div>
              <span className="font-serif text-xl text-text-inverted tracking-tight">
                AutoPrime
              </span>
            </Link>

            {/* Desktop nav */}
            <nav className="hidden md:flex items-center gap-1" aria-label="Navegação principal">
              {NAV_LINKS.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  className="px-4 py-2 rounded-lg font-sans text-sm font-medium text-text-muted
                    hover:text-text-inverted hover:bg-white/5
                    transition-colors duration-200 min-h-[44px] inline-flex items-center"
                >
                  {link.label}
                </Link>
              ))}
            </nav>

            {/* Desktop CTA */}
            <div className="hidden md:flex items-center gap-3">
              <a
                href={buildWhatsAppLink('Olá! Gostaria de mais informações sobre os veículos disponíveis.')}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 font-sans text-sm font-medium
                  text-text-muted hover:text-text-inverted transition-colors min-h-[44px]"
              >
                <Phone size={14} strokeWidth={1.5} />
                (11) 9 9999-9999
              </a>
              <Button variant="primary" size="sm" href="#estoque" magnetic>
                Ver Estoque
              </Button>
            </div>

            {/* Mobile menu button */}
            <motion.button
              whileTap={{ scale: 0.9 }}
              onClick={() => setMobileOpen(!mobileOpen)}
              className="md:hidden flex items-center justify-center w-11 h-11 rounded-xl
                text-text-muted hover:text-text-inverted hover:bg-white/5 transition-colors"
              aria-label={mobileOpen ? 'Fechar menu' : 'Abrir menu'}
              aria-expanded={mobileOpen}
            >
              <AnimatePresence mode="wait" initial={false}>
                {mobileOpen ? (
                  <motion.span
                    key="close"
                    initial={{ rotate: -90, opacity: 0 }}
                    animate={{ rotate: 0, opacity: 1 }}
                    exit={{ rotate: 90, opacity: 0 }}
                    transition={{ duration: 0.2 }}
                  >
                    <X size={20} strokeWidth={1.5} />
                  </motion.span>
                ) : (
                  <motion.span
                    key="open"
                    initial={{ rotate: 90, opacity: 0 }}
                    animate={{ rotate: 0, opacity: 1 }}
                    exit={{ rotate: -90, opacity: 0 }}
                    transition={{ duration: 0.2 }}
                  >
                    <Menu size={20} strokeWidth={1.5} />
                  </motion.span>
                )}
              </AnimatePresence>
            </motion.button>
          </div>
        </div>
      </motion.header>

      {/* Mobile drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <>
            <motion.div
              key="overlay"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.2 }}
              className="fixed inset-0 z-40 bg-navy-950/70 backdrop-blur-sm md:hidden"
              onClick={() => setMobileOpen(false)}
            />
            <motion.div
              key="drawer"
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
              className="fixed right-0 top-0 bottom-0 z-50 w-72 bg-navy-900 border-l border-border-dark
                flex flex-col md:hidden"
              style={{ paddingBottom: 'env(safe-area-inset-bottom, 1.5rem)' }}
            >
              {/* Header */}
              <div className="flex items-center justify-between p-5 border-b border-border-dark">
                <span className="font-serif text-lg text-text-inverted">AutoPrime</span>
                <button
                  onClick={() => setMobileOpen(false)}
                  className="flex items-center justify-center w-9 h-9 rounded-lg
                    text-text-muted hover:text-text-inverted hover:bg-white/5 transition-colors"
                  aria-label="Fechar menu"
                >
                  <X size={18} strokeWidth={1.5} />
                </button>
              </div>

              {/* Links */}
              <nav className="flex flex-col gap-1 p-4 flex-1" aria-label="Menu mobile">
                {NAV_LINKS.map((link, i) => (
                  <motion.div
                    key={link.href}
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.05 * i, duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
                  >
                    <Link
                      href={link.href}
                      onClick={() => setMobileOpen(false)}
                      className="flex items-center h-12 px-4 rounded-xl font-sans text-base font-medium
                        text-text-muted hover:text-text-inverted hover:bg-white/5 transition-colors"
                    >
                      {link.label}
                    </Link>
                  </motion.div>
                ))}
              </nav>

              {/* CTA */}
              <div className="p-4 border-t border-border-dark">
                <Button variant="primary" size="lg" href="#estoque" className="w-full" onClick={() => setMobileOpen(false)}>
                  Ver Estoque Completo
                </Button>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  )
}
