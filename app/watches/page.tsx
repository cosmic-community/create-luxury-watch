import type { Metadata } from 'next'
import { getWatches, getCollections } from '@/lib/cosmic'
import type { Collection, Watch } from '@/types'
import WatchesCatalog from '@/components/WatchesCatalog'
import SectionHeading from '@/components/SectionHeading'
import EmptyState from '@/components/EmptyState'

export const metadata: Metadata = {
  title: 'All Watches',
  description: 'Browse the full catalog of timepieces, filterable by collection.',
}

export default async function WatchesPage() {
  const [watches, collections] = await Promise.all([
    getWatches() as Promise<Watch[]>,
    getCollections() as Promise<Collection[]>,
  ])

  return (
    <div className="px-6 py-20 md:py-28">
      <div className="mx-auto max-w-6xl">
        <SectionHeading
          kicker="The Catalog"
          title="All Timepieces"
          subtitle="Every reference in the current collection, from dive instruments to dress complications."
        />

        {watches.length === 0 ? (
          <EmptyState message="No watches have been published yet." />
        ) : (
          <div className="mt-14">
            <WatchesCatalog watches={watches} collections={collections} />
          </div>
        )}
      </div>
    </div>
  )
}
