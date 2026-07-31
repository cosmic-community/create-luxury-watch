import { Watch } from '@/types'
import WatchCard from '@/components/WatchCard'

interface FeaturedWatchesProps {
  watches: Watch[]
}

export default function FeaturedWatches({ watches }: FeaturedWatchesProps) {
  return (
    <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8 mt-16">
      {watches.map((watch) => (
        <WatchCard key={watch.id} watch={watch} />
      ))}
    </div>
  )
}