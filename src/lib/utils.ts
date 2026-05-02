import { clsx, type ClassValue } from 'clsx'
import { twMerge } from 'tailwind-merge'

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}

export function formatCurrency(value: number): string {
  return new Intl.NumberFormat('pt-BR', {
    style: 'currency',
    currency: 'BRL',
    minimumFractionDigits: 0,
    maximumFractionDigits: 0,
  }).format(value)
}

export function formatMileage(value: number): string {
  if (value === 0) return '0 km'
  return new Intl.NumberFormat('pt-BR').format(value) + ' km'
}

// Shimmer placeholder for Next.js Image blur
export function shimmerBase64(w: number, h: number): string {
  const svg = `
    <svg width="${w}" height="${h}" xmlns="http://www.w3.org/2000/svg">
      <rect width="${w}" height="${h}" fill="#1E293B"/>
      <rect width="${w}" height="${h}" fill="url(#g)"/>
      <defs>
        <linearGradient id="g" x1="0%" y1="0%" x2="100%" y2="0%">
          <stop offset="0%" stop-color="#1E293B"/>
          <stop offset="50%" stop-color="#2D3F5A"/>
          <stop offset="100%" stop-color="#1E293B"/>
        </linearGradient>
      </defs>
    </svg>
  `
  const base64 =
    typeof Buffer !== 'undefined'
      ? Buffer.from(svg).toString('base64')
      : btoa(svg)
  return `data:image/svg+xml;base64,${base64}`
}

export const WHATSAPP_NUMBER = '5511999999999'

export function buildWhatsAppLink(message: string): string {
  const encoded = encodeURIComponent(message)
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encoded}`
}
