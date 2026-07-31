import type { Metadata } from 'next'
import { getReviews } from '@/lib/cosmic'
import type { Review } from '@/types'
import ReviewCard from '@/components/ReviewCard'
import SectionHeading from '@/components/SectionHeading'
import EmptyState from '@/components/EmptyState'

export const metadata: Metadata = {
  title: 'Owner Reviews',
  description: 'Verified impressions from the people who wear our timepieces every day.',
}

export default async function ReviewsPage() {
  const reviews = (await getReviews()) as Review[]

  const ratings = reviews
    .map((review) => review.metadata?.rating)
    .filter((rating): rating is number => typeof rating === 'number')

  const averageRating =
    ratings.length > 0
      ? (ratings.reduce((total, rating) => total + rating, 0) / ratings.length).toFixed(1)
      : null

  return (
    <div className="px-6 py-20 md:py-28">
      <div className="mx-auto max-w-6xl">
        <SectionHeading
          kicker="Owner Reviews"
          title="Worn, Tested, Reviewed"
          subtitle={
            averageRating
              ? `An average of ${averageRating} out of 5 across ${reviews.length} ${
                  reviews.length === 1 ? 'review' : 'reviews'
                }.`
              : 'Impressions from collectors and daily wearers.'
          }
        />

        {reviews.length === 0 ? (
          <EmptyState message="No reviews have been published yet." />
        ) : (
          <div className="mt-14 grid gap-8 md:grid-cols-2">
            {reviews.map((review) => (
              <ReviewCard key={review.id} review={review} showWatchLink />
            ))}
          </div>
        )}
      </div>
    </div>
  )
}
