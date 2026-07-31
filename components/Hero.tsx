import Link from 'next/link'

interface HeroProps {
  imageUrl?: string
  kicker?: string
  title: string
  subtitle?: string
  primaryCta?: { label: string; href: string }
  secondaryCta?: { label: string; href: string }
}

export default function Hero({ imageUrl, kicker, title, subtitle, primaryCta, secondaryCta }: HeroProps) {
  return (
    <section className="relative h-screen min-h-[600px] flex items-center justify-center overflow-hidden bg-charcoal">
      {imageUrl && (
        <img
          src={`${imageUrl}?w=2400&h=1600&fit=crop&auto=format,compress`}
          alt={title}
          className="absolute inset-0 w-full h-full object-cover opacity-70"
        />
      )}
      <div className="absolute inset-0 bg-gradient-to-b from-charcoal/60 via-charcoal/40 to-charcoal/85" />
      <div className="relative z-10 text-center px-6 max-w-4xl mx-auto">
        {kicker && <p className="text-gold uppercase tracking-[0.3em] text-sm mb-6">{kicker}</p>}
        <h1 className="font-serif text-5xl md:text-7xl text-ivory mb-6 leading-tight">{title}</h1>
        {subtitle && (
          <p className="text-ivory/80 text-lg md:text-xl max-w-2xl mx-auto mb-10 leading-relaxed">
            {subtitle}
          </p>
        )}
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          {primaryCta && (
            <Link
              href={primaryCta.href}
              className="inline-block bg-gold text-charcoal px-8 py-4 text-sm uppercase tracking-widest hover:bg-gold-light transition-colors"
            >
              {primaryCta.label}
            </Link>
          )}
          {secondaryCta && (
            <Link
              href={secondaryCta.href}
              className="inline-block border border-ivory/40 text-ivory px-8 py-4 text-sm uppercase tracking-widest hover:bg-ivory/10 transition-colors"
            >
              {secondaryCta.label}
            </Link>
          )}
        </div>
      </div>
    </section>
  )
}