'use client'

import { useMemo, useState } from 'react'
import { Watch, Collection } from '@/types'
import { getMetafieldValue, formatPrice } from '@/lib/utils'
import WatchCard from '@/components/WatchCard'
import EmptyState from '@/components/EmptyState'

interface WatchesCatalogProps {
  watches: Watch[]
  collections: Collection[]
}

export default function WatchesCatalog({ watches, collections }: WatchesCatalogProps) {
  const movementOptions = useMemo(() => {
    const values = new Set<string>()
    watches.forEach((watch) => {
      const value = getMetafieldValue(watch.metadata?.movement)
      if (value) values.add(value)
    })
    return Array.from(values).sort()
  }, [watches])

  const materialOptions = useMemo(() => {
    const values = new Set<string>()
    watches.forEach((watch) => {
      const value = getMetafieldValue(watch.metadata?.case_material)
      if (value) values.add(value)
    })
    return Array.from(values).sort()
  }, [watches])

  const maxPriceAvailable = useMemo(() => {
    const prices = watches
      .map((watch) => watch.metadata?.price)
      .filter((price): price is number => typeof price === 'number')
    return prices.length > 0 ? Math.max(...prices) : 0
  }, [watches])

  const [selectedCollection, setSelectedCollection] = useState('')
  const [selectedMovement, setSelectedMovement] = useState('')
  const [selectedMaterial, setSelectedMaterial] = useState('')
  const [maxPrice, setMaxPrice] = useState(maxPriceAvailable)

  const filteredWatches = watches.filter((watch) => {
    const collectionId = watch.metadata?.collection?.id
    const movement = getMetafieldValue(watch.metadata?.movement)
    const material = getMetafieldValue(watch.metadata?.case_material)
    const price = watch.metadata?.price ?? 0

    if (selectedCollection && collectionId !== selectedCollection) return false
    if (selectedMovement && movement !== selectedMovement) return false
    if (selectedMaterial && material !== selectedMaterial) return false
    if (maxPriceAvailable > 0 && price > maxPrice) return false

    return true
  })

  const handleReset = () => {
    setSelectedCollection('')
    setSelectedMovement('')
    setSelectedMaterial('')
    setMaxPrice(maxPriceAvailable)
  }

  return (
    <div className="grid lg:grid-cols-4 gap-12">
      <aside className="lg:col-span-1">
        <div className="lg:sticky lg:top-28 space-y-8">
          <div className="flex items-center justify-between">
            <h3 className="font-serif text-xl text-charcoal">Filters</h3>
            <button
              onClick={handleReset}
              className="text-xs uppercase tracking-widest text-charcoal/50 hover:text-gold transition-colors"
            >
              Reset
            </button>
          </div>

          {collections.length > 0 && (
            <div>
              <label className="block text-xs uppercase tracking-widest text-charcoal/50 mb-2">
                Collection
              </label>
              <select
                value={selectedCollection}
                onChange={(e) => setSelectedCollection(e.target.value)}
                className="w-full border border-charcoal/20 bg-transparent px-4 py-3 text-sm focus:outline-none focus:border-gold"
              >
                <option value="">All Collections</option>
                {collections.map((collection) => (
                  <option key={collection.id} value={collection.id}>
                    {getMetafieldValue(collection.metadata?.name) || collection.title}
                  </option>
                ))}
              </select>
            </div>
          )}

          {movementOptions.length > 0 && (
            <div>
              <label className="block text-xs uppercase tracking-widest text-charcoal/50 mb-2">
                Movement
              </label>
              <select
                value={selectedMovement}
                onChange={(e) => setSelectedMovement(e.target.value)}
                className="w-full border border-charcoal/20 bg-transparent px-4 py-3 text-sm focus:outline-none focus:border-gold"
              >
                <option value="">All Movements</option>
                {movementOptions.map((movement) => (
                  <option key={movement} value={movement}>
                    {movement}
                  </option>
                ))}
              </select>
            </div>
          )}

          {materialOptions.length > 0 && (
            <div>
              <label className="block text-xs uppercase tracking-widest text-charcoal/50 mb-2">
                Case Material
              </label>
              <select
                value={selectedMaterial}
                onChange={(e) => setSelectedMaterial(e.target.value)}
                className="w-full border border-charcoal/20 bg-transparent px-4 py-3 text-sm focus:outline-none focus:border-gold"
              >
                <option value="">All Materials</option>
                {materialOptions.map((material) => (
                  <option key={material} value={material}>
                    {material}
                  </option>
                ))}
              </select>
            </div>
          )}

          {maxPriceAvailable > 0 && (
            <div>
              <label className="block text-xs uppercase tracking-widest text-charcoal/50 mb-2">
                Max Price: {formatPrice(maxPrice)}
              </label>
              <input
                type="range"
                min={0}
                max={maxPriceAvailable}
                value={maxPrice}
                onChange={(e) => setMaxPrice(Number(e.target.value))}
                className="w-full accent-gold"
              />
            </div>
          )}
        </div>
      </aside>

      <div className="lg:col-span-3">
        <p className="text-sm text-charcoal/50 mb-8">
          Showing {filteredWatches.length} of {watches.length} watches
        </p>
        {filteredWatches.length > 0 ? (
          <div className="grid sm:grid-cols-2 xl:grid-cols-3 gap-8">
            {filteredWatches.map((watch) => (
              <WatchCard key={watch.id} watch={watch} />
            ))}
          </div>
        ) : (
          <EmptyState message="No watches match your selected filters." />
        )}
      </div>
    </div>
  )
}