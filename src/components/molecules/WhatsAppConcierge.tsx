'use client'

import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { MessageCircle } from 'lucide-react'
import { buildWhatsAppLink } from '@/lib/utils'

export function WhatsAppConcierge() {
  const [visible, setVisible] = useState(false)
  const [hovered, setHovered] = useState(false)

  // Delay appearance for better UX
  useEffect(() => {
    const t = setTimeout(() => setVisible(true), 2000)
    return () => clearTimeout(t)
  }, [])

  const msg = 'Olá! Gostaria de conhecer os veículos disponíveis e condições de financiamento.'

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          initial={{ opacity: 0, scale: 0.8, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.8, y: 20 }}
          transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
          className="fixed bottom-6 right-4 sm:right-6 z-50 flex items-end gap-3"
          style={{ paddingBottom: 'env(safe-area-inset-bottom, 0px)' }}
        >
          {/* Tooltip */}
          <AnimatePresence>
            {hovered && (
              <motion.div
                initial={{ opacity: 0, x: 10, scale: 0.95 }}
                animate={{ opacity: 1, x: 0, scale: 1 }}
                exit={{ opacity: 0, x: 10, scale: 0.95 }}
                transition={{ duration: 0.2, ease: 'easeOut' }}
                className="mb-1 px-4 py-2.5 rounded-2xl text-sm font-sans font-medium text-text-primary
                  bg-surface-card shadow-card-hover border border-border whitespace-nowrap"
              >
                <span className="block text-xs font-mono text-text-muted uppercase tracking-widest mb-0.5">
                  Concierge
                </span>
                Falar com Consultor
              </motion.div>
            )}
          </AnimatePresence>

          {/* Button */}
          <motion.a
            href={buildWhatsAppLink(msg)}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Falar com consultor via WhatsApp"
            onMouseEnter={() => setHovered(true)}
            onMouseLeave={() => setHovered(false)}
            whileHover={{ scale: 1.08 }}
            whileTap={{ scale: 0.93 }}
            className="relative flex items-center justify-center w-14 h-14 min-h-[44px] min-w-[44px]
              rounded-2xl bg-[#25D366] text-white shadow-card-hover"
          >
            {/* Pulse ring */}
            <span className="absolute inset-0 rounded-2xl bg-[#25D366] animate-ping opacity-25" />
            <MessageCircle size={24} strokeWidth={1.5} />
          </motion.a>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
