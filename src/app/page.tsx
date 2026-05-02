import { Suspense } from 'react'
import { Navbar } from '@/components/organisms/Navbar'
import { HeroSection } from '@/components/organisms/HeroSection'
import { InventorySection } from '@/components/organisms/InventorySection'
import { Footer } from '@/components/organisms/Footer'
import { SkeletonCard } from '@/components/atoms/SkeletonCard'

// Inventory skeleton fallback during streaming
function InventorySkeleton() {
  return (
    <section className="bg-surface-muted pt-20 pb-10">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="h-8 w-48 rounded-lg skeleton-light mb-4" />
        <div className="h-12 w-72 rounded-xl skeleton-light mb-10" />
        <div className="grid grid-cols-1 md:grid-cols-3 gap-5 mb-5">
          <SkeletonCard featured />
          <SkeletonCard />
          <SkeletonCard />
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {Array.from({ length: 6 }).map((_, i) => (
            <SkeletonCard key={i} />
          ))}
        </div>
      </div>
    </section>
  )
}

export default function HomePage() {
  return (
    <main>
      <Navbar />
      <HeroSection />
      <Suspense fallback={<InventorySkeleton />}>
        <InventorySection />
      </Suspense>
      <Footer />
    </main>
  )
}
