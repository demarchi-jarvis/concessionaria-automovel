'use client'

import { useActionState, useOptimistic, startTransition } from 'react'
import { motion, AnimatePresence, LayoutGroup } from 'framer-motion'
import { Search } from 'lucide-react'
import { Car } from '@/types/car'
import { FilterState } from '@/types/car'
import { VehicleCard } from '@/components/molecules/VehicleCard'
import { FilterBar } from '@/components/molecules/FilterBar'
import { filterCarsAction } from '@/app/actions'
import { inventory } from '@/data/inventory'

const initialState: FilterState = {
  cars: inventory,
  brand: 'all',
  category: 'all',
  transmission: 'all',
  minPrice: 0,
  maxPrice: 999999,
}

export function InventorySection() {
  const [state, formAction, isPending] = useActionState(filterCarsAction, initialState)
  const [optimisticState, setOptimisticState] = useOptimistic(state)

  const handleFilter = (filters: { brand: string; category: string; transmission: string }) => {
    // Optimistic update: immediately filter locally
    const optimisticFiltered = inventory.filter((car) => {
      if (filters.brand !== 'all' && car.brand !== filters.brand) return false
      if (filters.category !== 'all' && car.category !== filters.category) return false
      if (filters.transmission !== 'all' && car.transmission !== filters.transmission) return false
      return true
    })

    startTransition(() => {
      setOptimisticState({ ...state, ...filters, cars: optimisticFiltered })

      const fd = new FormData()
      fd.set('brand', filters.brand)
      fd.set('category', filters.category)
      fd.set('transmission', filters.transmission)
      fd.set('minPrice', state.minPrice.toString())
      fd.set('maxPrice', state.maxPrice.toString())
      formAction(fd)
    })
  }

  const displayCars = optimisticState.cars
  const featured = displayCars.filter((c) => c.featured)
  const regular = displayCars.filter((c) => !c.featured)

  return (
    <section id="estoque" className="bg-surface-muted">
      {/* Section header */}
      <div className="bg-surface-muted pt-20 pb-4">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4 mb-2">
            <div>
              <div className="flex items-center gap-2 mb-3">
                <div className="w-5 h-px bg-action" />
                <span className="font-mono text-tech-sm text-action uppercase tracking-[0.2em]">
                  Estoque
                </span>
              </div>
              <h2 className="font-serif text-display-md text-text-primary leading-tight">
                Encontre seu
                <br />
                <span className="text-action">veículo ideal.</span>
              </h2>
            </div>
            <div className="flex items-center gap-2 pb-1">
              <motion.span
                key={displayCars.length}
                initial={{ opacity: 0, y: -8 }}
                animate={{ opacity: 1, y: 0 }}
                className="font-serif text-display-md text-text-primary"
              >
                {displayCars.length}
              </motion.span>
              <span className="font-mono text-tech-md text-text-muted uppercase tracking-widest">
                {displayCars.length === 1 ? 'veículo' : 'veículos'}
              </span>
              {isPending && (
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  className="w-4 h-4 border-2 border-action border-t-transparent rounded-full animate-spin"
                  aria-label="Filtrando..."
                />
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Filter bar (sticky) */}
      <FilterBar
        activeBrand={optimisticState.brand}
        activeCategory={optimisticState.category}
        activeTransmission={optimisticState.transmission}
        onFilter={handleFilter}
      />

      {/* Grid */}
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-10">
        <AnimatePresence mode="wait">
          {displayCars.length === 0 ? (
            <motion.div
              key="empty"
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 16 }}
              className="flex flex-col items-center justify-center py-24 text-center"
            >
              <div className="w-16 h-16 rounded-2xl bg-border flex items-center justify-center mb-6">
                <Search size={28} strokeWidth={1} className="text-text-muted" />
              </div>
              <h3 className="font-serif text-display-sm text-text-primary mb-2">
                Nenhum veículo encontrado
              </h3>
              <p className="font-sans text-body-md text-text-secondary max-w-sm">
                Tente ajustar os filtros ou entre em contato para saber sobre novos itens no estoque.
              </p>
            </motion.div>
          ) : (
            <motion.div key="grid" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
              <LayoutGroup>
                {/* ── Featured bento row ── */}
                {featured.length > 0 && (
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-5 mb-5">
                    {featured.slice(0, 3).map((car, i) => (
                      <BentoCard key={car.id} car={car} index={i} featured={i === 0} />
                    ))}
                  </div>
                )}

                {/* ── Secondary bento row (remaining featured) ── */}
                {featured.length > 3 && (
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-5 mb-5">
                    {featured.slice(3).map((car, i) => (
                      <BentoCard key={car.id} car={car} index={i + 3} />
                    ))}
                  </div>
                )}

                {/* ── Regular grid ── */}
                {regular.length > 0 && (
                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
                    {regular.map((car, i) => (
                      <BentoCard key={car.id} car={car} index={i} />
                    ))}
                  </div>
                )}
              </LayoutGroup>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </section>
  )
}

// Scroll-triggered card wrapper
function BentoCard({ car, index, featured = false }: { car: Car; index: number; featured?: boolean }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-60px' }}
      transition={{ duration: 0.5, delay: index * 0.06, ease: [0.16, 1, 0.3, 1] }}
      className={featured ? 'md:col-span-2' : ''}
    >
      <VehicleCard car={car} featured={featured} layoutId={`car-${car.id}`} />
    </motion.div>
  )
}
