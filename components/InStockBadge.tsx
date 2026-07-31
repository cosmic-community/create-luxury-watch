interface InStockBadgeProps {
  inStock: boolean
}

export default function InStockBadge({ inStock }: InStockBadgeProps) {
  return (
    <span
      className={`inline-flex items-center gap-2 text-xs uppercase tracking-widest ${
        inStock ? 'text-emerald-700' : 'text-red-700'
      }`}
    >
      <span className={`w-2 h-2 rounded-full ${inStock ? 'bg-emerald-600' : 'bg-red-600'}`} />
      {inStock ? 'In Stock' : 'Out of Stock'}
    </span>
  )
}