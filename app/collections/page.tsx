import type { Metadata } from 'next'
import { getCollections } from '@/lib/cosmic'
import type { Collection } from '@/types'
import CollectionCard from '@/components/CollectionCard'
import SectionHeading from '@/components/SectionHeading'
import EmptyState from '@/components/EmptyState'

export const metadata: Metadata = {
  title: 'Collections',
  description: 'Explore our curated watch collections, each defined by a distinct character and craft.',
}

export default async function CollectionsPage() {
  const collections = (await getCollections()) as Collection[]

  return (
    <div className="px-6 py-20 md:py-28">
      <div className="mx-auto max-w-6xl">
        <SectionHeading
          kicker="Collections"
          title="Curated Collections"
          subtitle="Each collection is built around a single idea, expressed in movement, material and proportion."
        />

        {collections.length === 0 ? (
          <EmptyState message="No collections have been published yet." />
        ) : (
          <div className="mt-14 grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
            {collections.map((collection) => (
              <CollectionCard key={collection.id} collection={collection} />
            ))}
          </div>
        )}
      </div>
    </div>
  )
}
