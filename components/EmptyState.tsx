interface EmptyStateProps {
  message: string
}

export default function EmptyState({ message }: EmptyStateProps) {
  return (
    <div className="text-center py-24 border border-dashed border-charcoal/20">
      <p className="text-charcoal/50">{message}</p>
    </div>
  )
}