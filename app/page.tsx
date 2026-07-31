import { getWatches, getCollections, getReviews } from '@/lib/cosmic'
import Hero from '@/components/Hero'
import SectionHeading from '@/components/SectionHeading'
import FeaturedWatches from '@/components/FeaturedWatches'
import CollectionHighlights from '@/components/CollectionHighlights'
import ReviewCard from '@/components/ReviewCard'
import Link from 'next/link'

export const metadata = {
  title: 'Create Luxury Watch | Timeless Craftsmanship',
  description:
    'Discover an exquisite collection of luxury timepieces, curated collections, and verified customer reviews.',
}

export default async function HomePage() {
  const [watches, collections, reviews] = await Promise.all([
    getWatches(),
    getCollections(),
    getReviews(),
  ])

  const featuredWatches = watches.filter((w) => w.metadata?.in_stock !== false).slice(0, 4)
  const heroImage =
    collections[0]?.metadata?.hero_image?.imgix_url || watches[0]?.metadata?.featured_image?.imgix_url
  const featuredReviews = reviews.slice(0, 3)

  return (
    <div>
      <Hero
        imageUrl={heroImage}
        kicker="Est. Craftsmanship"
        title="Timeless Precision, Timeless Style"
        subtitle="Discover an exquisite collection of Swiss-inspired luxury timepieces, crafted for those who appreciate the art of horology."
        primaryCta={{ label: 'Explore Watches', href: '/watches' }}
        secondaryCta={{ label: 'View Collections', href: '/collections' }}
      />

      <section className="max-w-7xl mx-auto px-6 lg:px-8 py-24">
        <SectionHeading
          kicker="Featured"
          title="Signature Timepieces"
          subtitle="A curated selection of our most coveted watches."
        />
        {featuredWatches.length > 0 ? (
          <FeaturedWatches watches={featuredWatches} />
        ) : (
          <p className="text-center text-charcoal/60 mt-16">No watches available yet.</p>
        )}
        <div className="text-center mt-12">
          <Link
            href="/watches"
            className="inline-block border border-charcoal px-8 py-3 text-sm tracking-widest uppercase hover:bg-charcoal hover:text-ivory transition-colors"
          >
            View All Watches
          </Link>
        </div>
      </section>

      {collections.length > 0 && (
        <section className="bg-charcoal text-ivory py-24">
          <div className="max-w-7xl mx-auto px-6 lg:px-8">
            <SectionHeading
              kicker="Collections"
              title="Curated Collections"
              subtitle="Each collection tells its own story of design and heritage."
              light
            />
            <CollectionHighlights collections={collections.slice(0, 3)} light />
          </div>
        </section>
      )}

      {featuredReviews.length > 0 && (
        <section className="max-w-7xl mx-auto px-6 lg:px-8 py-24">
          <SectionHeading kicker="Testimonials" title="What Our Clients Say" />
          <div className="grid md:grid-cols-3 gap-8 mt-16">
            {featuredReviews.map((review) => (
              <ReviewCard key={review.id} review={review} />
            ))}
          </div>
          <div className="text-center mt-12">
            <Link
              href="/reviews"
              className="inline-block border border-charcoal px-8 py-3 text-sm tracking-widest uppercase hover:bg-charcoal hover:text-ivory transition-colors"
            >
              Read All Reviews
            </Link>
          </div>
        </section>
      )}
    </div>
  )
}