import Link from 'next/link'

export default function NotFound() {
  return (
    <div className="flex min-h-[60vh] items-center justify-center px-6 py-24">
      <div className="text-center">
        <p className="text-xs uppercase tracking-[0.3em] text-neutral-500">404</p>
        <h1 className="mt-4 text-3xl font-light md:text-4xl">This page could not be found</h1>
        <p className="mx-auto mt-4 max-w-md text-sm leading-relaxed text-neutral-600">
          The page you are looking for may have moved. Browse the catalog or return to the homepage.
        </p>
        <div className="mt-10 flex flex-wrap items-center justify-center gap-4">
          <Link
            href="/"
            className="border border-neutral-900 px-8 py-4 text-xs uppercase tracking-[0.2em] transition hover:bg-neutral-900 hover:text-white"
          >
            Homepage
          </Link>
          <Link
            href="/watches"
            className="border border-neutral-300 px-8 py-4 text-xs uppercase tracking-[0.2em] text-neutral-600 transition hover:border-neutral-900 hover:text-neutral-900"
          >
            All Watches
          </Link>
        </div>
      </div>
    </div>
  )
}
