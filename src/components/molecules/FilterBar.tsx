'use client'

import { motion } from 'framer-motion'
import { SlidersHorizontal, X } from 'lucide-react'
import { Category, Transmission } from '@/types/car'
import { BRANDS } from '@/data/inventory'
import { cn } from '@/lib/utils'

interface FilterBarProps {
  activeBrand: string
  activeCategory: string
  activeTransmission: string
  onFilter: (filters: { brand: string; category: string; transmission: string }) => void
}

const CATEGORIES = Object.values(Category)
const TRANSMISSIONS = [Transmission.AUTOMATIC, Transmission.MANUAL, Transmission.CVT]

interface PillProps {
  label: string
  active: boolean
  onClick: () => void
}

function FilterPill({ label, active, onClick }: PillProps) {
  return (
    <motion.button
      onClick={onClick}
      whileTap={{ scale: 0.95 }}
      className={cn(
        'inline-flex items-center gap-1.5 h-9 px-4 rounded-xl font-sans text-sm font-medium',
        'transition-all duration-200 ease-spring border whitespace-nowrap',
        'min-h-[44px] touch-target',
        active
          ? 'bg-action text-white border-action shadow-card-action'
          : 'bg-surface-card text-text-secondary border-border hover:border-action/50 hover:text-action'
      )}
      aria-pressed={active}
    >
      {label}
      {active && (
        <motion.span
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          exit={{ scale: 0 }}
          className="text-white/70"
        >
          <X size={12} strokeWidth={2} />
        </motion.span>
      )}
    </motion.button>
  )
}

export function FilterBar({ activeBrand, activeCategory, activeTransmission, onFilter }: FilterBarProps) {
  const hasActiveFilters =
    activeBrand !== 'all' || activeCategory !== 'all' || activeTransmission !== 'all'

  const update = (field: 'brand' | 'category' | 'transmission', value: string) => {
    const next = {
      brand: activeBrand,
      category: activeCategory,
      transmission: activeTransmission,
      [field]: value,
    }
    onFilter(next)
  }

  const clearAll = () => {
    onFilter({ brand: 'all', category: 'all', transmission: 'all' })
  }

  return (
    <div className="sticky top-[72px] z-40 bg-surface/95 backdrop-blur-glass border-b border-border">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center gap-3 py-3 overflow-x-auto scrollbar-hide">
          {/* Label */}
          <div className="flex items-center gap-1.5 text-text-muted shrink-0 mr-1">
            <SlidersHorizontal size={14} strokeWidth={1.5} />
            <span className="font-mono text-tech-sm uppercase tracking-widest">Filtros</span>
          </div>

          {/* Divider */}
          <div className="h-5 w-px bg-border shrink-0" />

          {/* Brand pills */}
          {BRANDS.map((brand) => (
            <FilterPill
              key={brand}
              label={brand}
              active={activeBrand === brand}
              onClick={() => update('brand', activeBrand === brand ? 'all' : brand)}
            />
          ))}

          <div className="h-5 w-px bg-border shrink-0" />

          {/* Category pills */}
          {CATEGORIES.map((cat) => (
            <FilterPill
              key={cat}
              label={cat}
              active={activeCategory === cat}
              onClick={() => update('category', activeCategory === cat ? 'all' : cat)}
            />
          ))}

          <div className="h-5 w-px bg-border shrink-0" />

          {/* Transmission pills */}
          {TRANSMISSIONS.map((t) => (
            <FilterPill
              key={t}
              label={t}
              active={activeTransmission === t}
              onClick={() => update('transmission', activeTransmission === t ? 'all' : t)}
            />
          ))}

          {/* Clear all */}
          {hasActiveFilters && (
            <motion.button
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.9 }}
              onClick={clearAll}
              className="inline-flex items-center gap-1.5 h-9 px-3 rounded-xl font-sans text-sm
                text-text-secondary hover:text-action transition-colors shrink-0 min-h-[44px]"
            >
              <X size={14} strokeWidth={1.5} />
              Limpar
            </motion.button>
          )}
        </div>
      </div>
    </div>
  )
}
