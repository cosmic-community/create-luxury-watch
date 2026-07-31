export default function Loading() {
  return (
    <div className="max-w-7xl mx-auto px-6 lg:px-8 py-24">
      <div className="animate-pulse space-y-8">
        <div className="h-8 w-1/3 bg-charcoal/10 rounded" />
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {Array.from({ length: 4 }).map((_, index) => (
            <div key={index} className="space-y-4">
              <div className="aspect-[4/5] bg-charcoal/10 rounded" />
              <div className="h-4 w-2/3 bg-charcoal/10 rounded" />
              <div className="h-4 w-1/3 bg-charcoal/10 rounded" />
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}