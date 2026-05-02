'use server'

import { inventory } from '@/data/inventory'
import { Car, FilterState } from '@/types/car'

export async function filterCarsAction(
  _prevState: FilterState,
  formData: FormData
): Promise<FilterState> {
  const brand = (formData.get('brand') as string) || 'all'
  const category = (formData.get('category') as string) || 'all'
  const transmission = (formData.get('transmission') as string) || 'all'
  const minPrice = Number(formData.get('minPrice')) || 0
  const maxPrice = Number(formData.get('maxPrice')) || 999999

  // Simulate a small server delay for realistic UX
  await new Promise((resolve) => setTimeout(resolve, 150))

  const filtered: Car[] = inventory.filter((car) => {
    if (brand !== 'all' && car.brand !== brand) return false
    if (category !== 'all' && car.category !== category) return false
    if (transmission !== 'all' && car.transmission !== transmission) return false
    if (car.price < minPrice || car.price > maxPrice) return false
    return true
  })

  return { cars: filtered, brand, category, transmission, minPrice, maxPrice }
}
