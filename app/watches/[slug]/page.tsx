import type { Metadata } from 'next'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { getWatch, getWatches, getReviews } from '@/lib/cosmic'
import { markdownToHtml, markdownToPlainText } from '@/lib/markdown'
import type { Review, Watch } from '@/types'
import WatchGallery from '@/components/WatchGallery'
import ReviewCard from '@/components/ReviewCard'
import SectionHeading from '@/components/SectionHeading'

interface PageProps {
  params: Promise<{ slug: string }>
}

function formatPrice(price?: number): string {
  if (typeof price !== 'number') return 'Price on request'
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
    maximumFractionDigits: 0,
  }).format(price)
}

export async function generateStaticParams() {
  const watches = (await getWatches()) as Watch[]
  return watches.map((watch) => ({ slug: watch.slug }))
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params
  const watch = (await getWatch(slug)) as Watch | null

  if (!watch) {
    return { title: 'Watch not found' }
  }

  const name = watch.metadata?.name || watch.title

  return {
    title: name,
    description: markdownToPlainText(watch.metadata?.description) || `Discover the ${name}.`,
  }
}

export default async function WatchDetailPage({ params }: PageProps) {
  const { slug } = await params
  const watch = (await getWatch(slug)) as Watch | null

  if (!watch) {
    notFound()
  }

  const allReviews = (await getReviews()) as Review[]
  const reviews = allReviews.filter((review) => review.metadata?.watch?.id === watch.id)

  const name = watch.metadata?.name || watch.title
  const collection = watch.metadata?.collection
  const inStock = watch.metadata?.in_stock !== false
  const descriptionHtml = markdownToHtml(watch.metadata?.description)

  const galleryImages = [
    ...(watch.metadata?.featured_image ? [watch.metadata.featured_image] : []),
    ...(watch.metadata?.gallery || []),
  ]

  const specs: { label: string; value?: string }[] = [
    { label: 'Reference', value: watch.metadata?.reference_number },
    { label: 'Movement', value: watch.metadata?.movement },
    { label: 'Case Material', value: watch.metadata?.case_material },
    { label: 'Case Size', value: watch.metadata?.case_size },
  ]

  const presentSpecs = specs.filter((spec) => Boolean(spec.value))

  return (
    <div className="px-6 py-16 md:py-24">
      <div className="mx-auto max-w-6xl">
        <nav className="mb-10 text-xs uppercase tracking-[0.2em] text-neutral-500">
          <Link href="/watches" className="hover:text-neutral-900">
            Watches
          </Link>
          <span className="mx-2">/</span>
          <span className="text-neutral-900">{name}</span>
        </nav>

        <div className="grid gap-14 lg:grid-cols-2">
          <div>
            {galleryImages.length > 0 ? (
              <WatchGallery images={galleryImages} title={name} />
            ) : (
              <div className="flex aspect-square items-center justify-center bg-neutral-100 text-sm text-neutral-400">
                No imagery available
              </div>
            )}
          </div>

          <div>
            {collection ? (
              <Link
                href={`/collections/${collection.slug}`}
                className="text-xs uppercase tracking-[0.3em] text-neutral-500 hover:text-neutral-900"
              >
                {collection.metadata?.name || collection.title}
              </Link>
            ) : null}

            <h1 className="mt-4 text-3xl font-light md:text-5xl">{name}</h1>

            {watch.metadata?.reference_number ? (
              <p className="mt-2 text-sm text-neutral-500">Ref. {watch.metadata.reference_number}</p>
            ) : null}

            <div className="mt-8 flex items-center gap-4">
              <p className="text-2xl font-light">{formatPrice(watch.metadata?.price)}</p>
              <span
                className={`rounded-full px-3 py-1 text-xs uppercase tracking-[0.15em] ${
                  inStock ? 'bg-emerald-50 text-emerald-700' : 'bg-neutral-100 text-neutral-500'
                }`}
              >
                {inStock ? 'In Stock' : 'Made to Order'}
              </span>
            </div>

            {descriptionHtml ? (
              <div
                className="prose prose-neutral mt-8 max-w-none leading-relaxed text-neutral-600 prose-headings:font-serif prose-headings:font-normal prose-headings:text-neutral-900 prose-h2:mt-8 prose-h2:text-xl prose-h3:mt-6 prose-h3:text-lg prose-p:text-neutral-600 prose-a:text-neutral-900 prose-strong:font-medium prose-strong:text-neutral-900 prose-blockquote:border-l-gold prose-blockquote:font-normal prose-blockquote:not-italic prose-blockquote:text-neutral-500 prose-li:text-neutral-600 prose-hr:border-neutral-200"
                dangerouslySetInnerHTML={{ __html: descriptionHtml }}
              />
            ) : null}

            {presentSpecs.length > 0 ? (
              <dl className="mt-10 divide-y divide-neutral-200 border-y border-neutral-200">
                {presentSpecs.map((spec) => (
                  <div key={spec.label} className="flex justify-between gap-6 py-4">
                    <dt className="text-xs uppercase tracking-[0.2em] text-neutral-500">{spec.label}</dt>
                    <dd className="text-right text-sm text-neutral-900">{spec.value}</dd>
                  </div>
                ))}
              </dl>
            ) : null}

            <Link
              href="/about"
              className="mt-10 inline-block border border-neutral-900 px-8 py-4 text-xs uppercase tracking-[0.2em] text-neutral-900 transition hover:bg-neutral-900 hover:text-white"
            >
              Enquire about this piece
            </Link>
          </div>
        </div>

        {reviews.length > 0 ? (
          <div className="mt-24">
            <SectionHeading
              kicker="Owner Reviews"
              title={`What owners say about the ${name}`}
            />
            <div className="mt-12 grid gap-8 md:grid-cols-2">
              {reviews.map((review) => (
                <ReviewCard key={review.id} review={review} />
              ))}
            </div>
          </div>
        ) : null}
      </div>
    </div>
  )
}
