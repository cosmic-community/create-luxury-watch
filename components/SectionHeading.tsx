interface SectionHeadingProps {
  kicker?: string
  title: string
  subtitle?: string
  center?: boolean
  light?: boolean
}

export default function SectionHeading({ kicker, title, subtitle, center, light }: SectionHeadingProps) {
  return (
    <div className={`max-w-2xl ${center ? 'text-center mx-auto' : ''}`}>
      {kicker && <p className="uppercase tracking-[0.3em] text-sm mb-3 text-gold">{kicker}</p>}
      <h2 className={`font-serif text-3xl md:text-4xl mb-4 ${light ? 'text-ivory' : 'text-charcoal'}`}>
        {title}
      </h2>
      {subtitle && (
        <p className={`text-lg leading-relaxed ${light ? 'text-ivory/70' : 'text-charcoal/60'}`}>
          {subtitle}
        </p>
      )}
    </div>
  )
}