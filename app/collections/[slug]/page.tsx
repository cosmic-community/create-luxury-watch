import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import { getCollection, getCollections, getWatchesByCollection } from '@/lib/cosmic'
import type { Collection, Watch } from '@/types'
import WatchCard from '@/components/WatchCard'
import SectionHeading from '@/components/SectionHeading'
import EmptyState from '@/components/EmptyState'

interface PageProps {
  params: Promise<{ slug: string }>
}

export async function generateStaticParams() {
  const collections = (await getCollections()) as Collection[]
  return collections.map((collection) => ({ slug: collection.slug }))
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params
  const collection = (await getCollection(slug)) as Collection | null

  if (!collection) {
    return { title: 'Collection not found' }
  }

  const name = collection.metadata?.name || collection.title

  return {
    title: name,
    description: collection.metadata?.description || `Discover the ${name} collection.`,
  }
}

export default async function CollectionDetailPage({ params }: PageProps) {
  const { slug } = await params
  const collection = (await getCollection(slug)) as Collection | null

  if (!collection) {
    notFound()
  }

  const watches = (await getWatchesByCollection(collection.id)) as Watch[]
  const name = collection.metadata?.name || collection.title
  const heroImage = collection.metadata?.hero_image

  return (
    <div>
      {heroImage?.imgix_url ? (
        <div className="relative h-[46vh] min-h-[320px] w-full overflow-hidden">
          <img
            src={`${heroImage.imgix_url}?w=2000&h=1000&fit=crop&auto=format,compress`}
            alt={name}
            width={2000}
            height={1000}
            className="h-full w-full object-cover"
          />
          <div className="absolute inset-0 bg-black/55" />
          <div className="absolute inset-0 flex items-end">
            <div className="mx-auto w-full max-w-6xl px-6 pb-12">
              <p className="text-xs uppercase tracking-[0.3em] text-white/70">Collection</p>
              <h1 className="mt-3 text-4xl font-light text-white md:text-6xl">{name}</h1>
            </div>
          </div>
        </div>
      ) : (
        <div className="px-6 pt-20">
          <div className="mx-auto max-w-6xl">
            <p className="text-xs uppercase tracking-[0.3em] text-neutral-500">Collection</p>
            <h1 className="mt-3 text-4xl font-light md:text-5xl">{name}</h1>
          </div>
        </div>
      )}

      <div className="px-6 py-16 md:py-20">
        <div className="mx-auto max-w-6xl">
          {collection.metadata?.description ? (
            <p className="max-w-3xl text-lg leading-relaxed text-neutral-600">
              {collection.metadata.description}
            </p>
          ) : null}

          <div className="mt-16">
            <SectionHeading
              kicker={`${watches.length} ${watches.length === 1 ? 'Model' : 'Models'}`}
              title={`Watches in ${name}`}
            />

            {watches.length === 0 ? (
              <EmptyState message="No watches have been added to this collection yet." />
            ) : (
              <div className="mt-12 grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
                {watches.map((watch) => (
                  <WatchCard key={watch.id} watch={watch} />
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}
