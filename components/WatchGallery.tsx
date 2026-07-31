'use client'

import { useState } from 'react'

interface GalleryImage {
  url: string
  imgix_url: string
}

interface WatchGalleryProps {
  images: GalleryImage[]
  title: string
}

export default function WatchGallery({ images, title }: WatchGalleryProps) {
  const [activeIndex, setActiveIndex] = useState(0)

  if (!images || images.length === 0) {
    return (
      <div className="aspect-square bg-ivory-dark flex items-center justify-center">
        <p className="text-charcoal/40 text-sm">No image available</p>
      </div>
    )
  }

  const activeImage = images[activeIndex]

  if (!activeImage) {
    return null
  }

  return (
    <div>
      <div className="aspect-square overflow-hidden bg-ivory-dark mb-4">
        <img
          src={`${activeImage.imgix_url}?w=1200&h=1200&fit=crop&auto=format,compress`}
          alt={title}
          className="w-full h-full object-cover"
        />
      </div>
      {images.length > 1 && (
        <div className="grid grid-cols-5 gap-3">
          {images.map((image, index) => (
            <button
              key={index}
              onClick={() => setActiveIndex(index)}
              className={`aspect-square overflow-hidden border-2 transition-colors ${
                index === activeIndex ? 'border-gold' : 'border-transparent'
              }`}
              aria-label={`View image ${index + 1}`}
            >
              <img
                src={`${image.imgix_url}?w=200&h=200&fit=crop&auto=format,compress`}
                alt={`${title} view ${index + 1}`}
                className="w-full h-full object-cover"
              />
            </button>
          ))}
        </div>
      )}
    </div>
  )
}