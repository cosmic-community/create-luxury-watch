import { createBucketClient } from '@cosmicjs/sdk'
import type { Collection, Watch, Review } from '@/types'

export const cosmic = createBucketClient({
  bucketSlug: process.env.COSMIC_BUCKET_SLUG as string,
  readKey: process.env.COSMIC_READ_KEY as string,
  writeKey: process.env.COSMIC_WRITE_KEY as string,
})

// Simple error helper for Cosmic SDK
function hasStatus(error: unknown): error is { status: number } {
  return typeof error === 'object' && error !== null && 'status' in error
}

export async function getCollections(): Promise<Collection[]> {
  try {
    const response = await cosmic.objects
      .find({ type: 'collections' })
      .props(['id', 'slug', 'title', 'metadata'])
      .depth(1)
    return response.objects as Collection[]
  } catch (error) {
    if (hasStatus(error) && error.status === 404) return []
    throw new Error('Failed to fetch collections')
  }
}

export async function getCollection(slug: string): Promise<Collection | null> {
  try {
    const response = await cosmic.objects
      .findOne({ type: 'collections', slug })
      .props(['id', 'slug', 'title', 'metadata'])
      .depth(1)
    return response.object as Collection
  } catch (error) {
    if (hasStatus(error) && error.status === 404) return null
    throw new Error('Failed to fetch collection')
  }
}

export async function getWatches(): Promise<Watch[]> {
  try {
    const response = await cosmic.objects
      .find({ type: 'watches' })
      .props(['id', 'slug', 'title', 'metadata'])
      .depth(1)
    return response.objects as Watch[]
  } catch (error) {
    if (hasStatus(error) && error.status === 404) return []
    throw new Error('Failed to fetch watches')
  }
}

export async function getWatch(slug: string): Promise<Watch | null> {
  try {
    const response = await cosmic.objects
      .findOne({ type: 'watches', slug })
      .props(['id', 'slug', 'title', 'metadata'])
      .depth(1)
    return response.object as Watch
  } catch (error) {
    if (hasStatus(error) && error.status === 404) return null
    throw new Error('Failed to fetch watch')
  }
}

export async function getWatchesByCollection(collectionId: string): Promise<Watch[]> {
  try {
    const response = await cosmic.objects
      .find({ type: 'watches', 'metadata.collection': collectionId })
      .props(['id', 'slug', 'title', 'metadata'])
      .depth(1)
    return response.objects as Watch[]
  } catch (error) {
    if (hasStatus(error) && error.status === 404) return []
    throw new Error('Failed to fetch watches for collection')
  }
}

export async function getReviews(): Promise<Review[]> {
  try {
    const response = await cosmic.objects
      .find({ type: 'reviews' })
      .props(['id', 'slug', 'title', 'metadata'])
      .depth(1)
    return response.objects as Review[]
  } catch (error) {
    if (hasStatus(error) && error.status === 404) return []
    throw new Error('Failed to fetch reviews')
  }
}

export async function getReviewsByWatch(watchId: string): Promise<Review[]> {
  try {
    const response = await cosmic.objects
      .find({ type: 'reviews', 'metadata.watch': watchId })
      .props(['id', 'slug', 'title', 'metadata'])
      .depth(1)
    return response.objects as Review[]
  } catch (error) {
    if (hasStatus(error) && error.status === 404) return []
    throw new Error('Failed to fetch reviews for watch')
  }
}