'use client'

import { useEffect } from 'react'

export default function Error({
  error,
  reset,
}: {
  error: Error & { digest?: string }
  reset: () => void
}) {
  useEffect(() => {
    console.error(error)
  }, [error])

  return (
    <div className="max-w-3xl mx-auto px-6 lg:px-8 py-32 text-center">
      <h1 className="font-serif text-4xl text-charcoal mb-6">Something Went Wrong</h1>
      <p className="text-charcoal/60 mb-10">
        We apologize for the inconvenience. Please try again.
      </p>
      <button
        onClick={reset}
        className="inline-block bg-charcoal text-ivory px-8 py-4 text-sm uppercase tracking-widest hover:bg-gold hover:text-charcoal transition-colors"
      >
        Try Again
      </button>
    </div>
  )
}