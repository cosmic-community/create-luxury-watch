import { Collection } from '@/types'
import CollectionCard from '@/components/CollectionCard'

interface CollectionHighlightsProps {
  collections: Collection[]
  light?: boolean
}

export default function CollectionHighlights({ collections, light }: CollectionHighlightsProps) {
  return (
    <div className="grid md:grid-cols-3 gap-8 mt-16">
      {collections.map((collection) => (
        <CollectionCard key={collection.id} collection={collection} light={light} />
      ))}
    </div>
  )
}