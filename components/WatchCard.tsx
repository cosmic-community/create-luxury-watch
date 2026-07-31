import Link from 'next/link'
import { Watch } from '@/types'
import { getMetafieldValue, formatPrice } from '@/lib/utils'
import InStockBadge from '@/components/InStockBadge'

interface WatchCardProps {
  watch: Watch
}

export default function WatchCard({ watch }: WatchCardProps) {
  const name = getMetafieldValue(watch.metadata?.name) || watch.title
  const image = watch.metadata?.featured_image
  const price = watch.metadata?.price
  const referenceNumber = getMetafieldValue(watch.metadata?.reference_number)
  const inStock = watch.metadata?.in_stock !== false

  return (
    <Link href={`/watches/${watch.slug}`} className="group block">
      <div className="relative aspect-[4/5] overflow-hidden bg-ivory-dark mb-4">
        {image && (
          <img
            src={`${image.imgix_url}?w=800&h=1000&fit=crop&auto=format,compress`}
            alt={name}
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
          />
        )}
      </div>
      <div className="flex items-start justify-between gap-4">
        <div>
          <h3 className="font-serif text-lg text-charcoal group-hover:text-gold transition-colors">
            {name}
          </h3>
          {referenceNumber && <p className="text-xs text-charcoal/50 mt-1">Ref. {referenceNumber}</p>}
        </div>
        <p className="text-charcoal/80 whitespace-nowrap">{formatPrice(price)}</p>
      </div>
      <div className="mt-2">
        <InStockBadge inStock={inStock} />
      </div>
    </Link>
  )
}