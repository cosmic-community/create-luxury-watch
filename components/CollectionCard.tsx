import Link from 'next/link'
import { Collection } from '@/types'
import { getMetafieldValue } from '@/lib/utils'

interface CollectionCardProps {
  collection: Collection
  light?: boolean
}

export default function CollectionCard({ collection, light }: CollectionCardProps) {
  const name = getMetafieldValue(collection.metadata?.name) || collection.title
  const description = getMetafieldValue(collection.metadata?.description)
  const image = collection.metadata?.hero_image

  return (
    <Link href={`/collections/${collection.slug}`} className="group block">
      <div className="relative aspect-[3/4] overflow-hidden mb-5 bg-charcoal">
        {image && (
          <img
            src={`${image.imgix_url}?w=1000&h=1300&fit=crop&auto=format,compress`}
            alt={name}
            className="w-full h-full object-cover opacity-90 group-hover:scale-105 group-hover:opacity-100 transition-all duration-700"
          />
        )}
        <div className="absolute inset-0 bg-gradient-to-t from-charcoal/70 via-transparent to-transparent" />
        <div className="absolute bottom-0 left-0 right-0 p-6">
          <h3 className="font-serif text-2xl text-ivory">{name}</h3>
        </div>
      </div>
      {description && (
        <p className={`text-sm leading-relaxed line-clamp-2 ${light ? 'text-ivory/60' : 'text-charcoal/60'}`}>
          {description}
        </p>
      )}
    </Link>
  )
}