import Link from 'next/link'

export default function Footer() {
  const year = new Date().getFullYear()

  return (
    <footer className="bg-charcoal text-ivory">
      <div className="max-w-7xl mx-auto px-6 lg:px-8 py-16">
        <div className="grid md:grid-cols-4 gap-12">
          <div className="md:col-span-2">
            <h3 className="font-serif text-xl tracking-widest uppercase mb-4">Create Luxury Watch</h3>
            <p className="text-ivory/60 max-w-sm leading-relaxed">
              An editorial destination for luxury timepieces, crafted for collectors and
              connoisseurs of fine horology.
            </p>
          </div>
          <div>
            <h4 className="text-xs uppercase tracking-widest text-ivory/50 mb-4">Shop</h4>
            <ul className="space-y-3">
              <li>
                <Link href="/watches" className="text-ivory/70 hover:text-gold transition-colors">
                  Watches
                </Link>
              </li>
              <li>
                <Link href="/collections" className="text-ivory/70 hover:text-gold transition-colors">
                  Collections
                </Link>
              </li>
            </ul>
          </div>
          <div>
            <h4 className="text-xs uppercase tracking-widest text-ivory/50 mb-4">Company</h4>
            <ul className="space-y-3">
              <li>
                <Link href="/about" className="text-ivory/70 hover:text-gold transition-colors">
                  About &amp; Contact
                </Link>
              </li>
              <li>
                <Link href="/reviews" className="text-ivory/70 hover:text-gold transition-colors">
                  Reviews
                </Link>
              </li>
              <li>
                <a
                  href="https://www.cosmicjs.com/community/projects/create-luxury-watch"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-ivory/70 hover:text-gold transition-colors"
                >
                  Clone this project
                </a>
              </li>
            </ul>
          </div>
        </div>
        <div className="border-t border-ivory/10 mt-12 pt-8 text-sm text-ivory/40 text-center">
          &copy; {year} Create Luxury Watch. All rights reserved.
        </div>
      </div>
    </footer>
  )
}