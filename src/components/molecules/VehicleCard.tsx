'use client'

import Image from 'next/image'
import { motion } from 'framer-motion'
import { Fuel, GitBranch, Gauge, ArrowRight } from 'lucide-react'
import { Car } from '@/types/car'
import { Badge } from '@/components/atoms/Badge'
import { cn, formatCurrency, formatMileage, shimmerBase64 } from '@/lib/utils'
import { buildWhatsAppLink } from '@/lib/utils'

interface VehicleCardProps {
  car: Car
  featured?: boolean
  layoutId?: string
}

export function VehicleCard({ car, featured = false, layoutId }: VehicleCardProps) {
  const whatsappMsg = `Olá! Tenho interesse no ${car.brand} ${car.model} ${car.year}. Poderia me informar mais detalhes e disponibilidade?`

  return (
    <motion.article
      layoutId={layoutId}
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.96 }}
      transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
      className={cn(
        'group relative rounded-2xl overflow-hidden bg-surface-card border border-border',
        'shadow-card cursor-pointer',
        featured && 'md:col-span-2'
      )}
      data-cursor="car"
      data-cursor-label="VER"
      whileHover={{ y: -4, boxShadow: '0 4px 12px rgba(0,0,0,0.08), 0 20px 40px rgba(0,0,0,0.14)' }}
      whileTap={{ scale: 0.98 }}
    >
      {/* Image wrapper */}
      <div className={cn('relative overflow-hidden', featured ? 'h-72' : 'h-52')}>
        <Image
          src={car.images[0]}
          alt={`${car.brand} ${car.model} ${car.year}`}
          fill
          sizes={featured ? '(max-width:768px) 100vw, 66vw' : '(max-width:768px) 100vw, 33vw'}
          className="object-cover transition-transform duration-700 ease-spring group-hover:scale-105"
          placeholder="blur"
          blurDataURL={shimmerBase64(800, featured ? 720 : 520)}
          priority={featured}
          fetchPriority={featured ? 'high' : 'auto'}
        />

        {/* Hover overlay with specs */}
        <motion.div
          initial={{ opacity: 0 }}
          whileHover={{ opacity: 1 }}
          transition={{ duration: 0.25 }}
          className="absolute inset-0 bg-gradient-to-t from-navy-900/95 via-navy-900/60 to-transparent
            flex flex-col justify-end p-5 gap-2"
        >
          {/* Quick specs row */}
          <div className="flex items-center gap-4">
            <div className="text-center">
              <p className="font-mono text-tech-sm text-text-muted uppercase tracking-widest">0–100</p>
              <p className="font-serif text-white text-lg leading-none">{car.specs.acceleration}</p>
            </div>
            <div className="w-px h-8 bg-white/20" />
            <div className="text-center">
              <p className="font-mono text-tech-sm text-text-muted uppercase tracking-widest">Motor</p>
              <p className="font-mono text-white text-sm leading-none">{car.specs.engine}</p>
            </div>
            <div className="w-px h-8 bg-white/20" />
            <div className="text-center">
              <p className="font-mono text-tech-sm text-text-muted uppercase tracking-widest">CV</p>
              <p className="font-serif text-white text-lg leading-none">{car.specs.horsepower}</p>
            </div>
          </div>

          {/* WhatsApp CTA */}
          <a
            href={buildWhatsAppLink(whatsappMsg)}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-1 inline-flex items-center justify-center gap-2 rounded-xl bg-action h-11
              text-white font-sans font-medium text-sm transition-colors hover:bg-action-hover"
            onClick={(e) => e.stopPropagation()}
          >
            Consultar agora
            <ArrowRight size={14} strokeWidth={1.5} />
          </a>
        </motion.div>

        {/* Badge */}
        {car.badge && (
          <div className="absolute top-3 left-3">
            <Badge variant="action">{car.badge}</Badge>
          </div>
        )}
      </div>

      {/* Card body */}
      <div className="p-5">
        {/* Brand + year */}
        <div className="flex items-center justify-between mb-1">
          <span className="font-mono text-tech-sm text-text-muted uppercase tracking-widest">
            {car.brand} · {car.year}
          </span>
          {car.mileage === 0 ? (
            <Badge variant="success" className="text-[10px]">0 km</Badge>
          ) : (
            <span className="font-mono text-tech-sm text-text-secondary">
              {formatMileage(car.mileage)}
            </span>
          )}
        </div>

        {/* Model */}
        <h3 className="font-serif text-display-sm text-text-primary leading-tight mb-2">
          {car.model}
        </h3>

        {/* Description */}
        <p className="font-sans text-body-sm text-text-secondary line-clamp-2 mb-4">
          {car.description}
        </p>

        {/* Meta tags */}
        <div className="flex flex-wrap gap-2 mb-4">
          <span className="inline-flex items-center gap-1 font-mono text-tech-sm text-text-secondary">
            <Fuel size={12} strokeWidth={1} className="text-action" />
            {car.fuelType}
          </span>
          <span className="inline-flex items-center gap-1 font-mono text-tech-sm text-text-secondary">
            <GitBranch size={12} strokeWidth={1} className="text-action" />
            {car.transmission}
          </span>
          <span className="inline-flex items-center gap-1 font-mono text-tech-sm text-text-secondary">
            <Gauge size={12} strokeWidth={1} className="text-action" />
            {car.specs.consumption}
          </span>
        </div>

        {/* Price + CTA */}
        <div className="flex items-center justify-between pt-4 border-t border-border">
          <div>
            <p className="font-mono text-tech-sm text-text-muted uppercase tracking-widest">A partir de</p>
            <p className="font-serif text-display-sm text-text-primary leading-none">
              {formatCurrency(car.price)}
            </p>
          </div>
          <motion.a
            href={buildWhatsAppLink(whatsappMsg)}
            target="_blank"
            rel="noopener noreferrer"
            whileHover={{ scale: 1.03 }}
            whileTap={{ scale: 0.97 }}
            className="inline-flex items-center gap-1.5 rounded-xl bg-action h-10 px-4
              text-white font-sans font-medium text-sm transition-colors hover:bg-action-hover"
            onClick={(e) => e.stopPropagation()}
          >
            Ver detalhes
            <ArrowRight size={14} strokeWidth={1.5} />
          </motion.a>
        </div>
      </div>
    </motion.article>
  )
}
