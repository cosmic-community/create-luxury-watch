import Link from 'next/link'
import { Review } from '@/types'
import { getMetafieldValue } from '@/lib/utils'
import StarRating from '@/components/StarRating'
import VerifiedBadge from '@/components/VerifiedBadge'

interface ReviewCardProps {
  review: Review
  showWatchLink?: boolean
}

export default function ReviewCard({ review, showWatchLink }: ReviewCardProps) {
  const reviewerName = getMetafieldValue(review.metadata?.reviewer_name) || 'Anonymous'
  const ratingValue = review.metadata?.rating
  const rating = typeof ratingValue === 'number' ? ratingValue : Number(ratingValue) || 0
  const headline = getMetafieldValue(review.metadata?.headline)
  const reviewText = getMetafieldValue(review.metadata?.review)
  const isVerified = Boolean(review.metadata?.verified_owner)
  const watch = review.metadata?.watch

  return (
    <div className="border border-charcoal/10 p-8 h-full flex flex-col bg-ivory">
      <StarRating rating={rating} size="sm" />
      {headline && <h3 className="font-serif text-xl text-charcoal mt-4 mb-3">{headline}</h3>}
      {reviewText && <p className="text-charcoal/70 leading-relaxed mb-6 flex-1">{reviewText}</p>}
      <div className="flex items-center justify-between flex-wrap gap-3 mt-auto pt-4 border-t border-charcoal/10">
        <div>
          <p className="text-sm font-medium text-charcoal">{reviewerName}</p>
          {showWatchLink && watch && (
            <Link
              href={`/watches/${watch.slug}`}
              className="text-xs text-charcoal/50 hover:text-gold transition-colors"
            >
              {getMetafieldValue(watch.metadata?.name) || watch.title}
            </Link>
          )}
        </div>
        {isVerified && <VerifiedBadge />}
      </div>
    </div>
  )
}