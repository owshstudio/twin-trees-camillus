import Link from "next/link";

export default function Footer() {
  return (
    <footer className="bg-brown-dark border-t border-red-deep/30">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {/* Brand */}
          <div>
            <div className="flex items-center gap-3 mb-4">
              <span className="text-3xl">🍕</span>
              <div>
                <span className="font-[family-name:var(--font-playfair)] text-2xl font-bold text-cream">
                  Twin Trees
                </span>
                <span className="block text-xs text-gold tracking-widest uppercase">
                  Camillus
                </span>
              </div>
            </div>
            <p className="text-cream-muted/70 text-sm leading-relaxed">
              Passion for Pizza | Original Syracuse Style since 1957. Proudly
              serving the Camillus community.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="font-[family-name:var(--font-playfair)] text-lg font-bold text-cream mb-4">
              Quick Links
            </h3>
            <ul className="space-y-2">
              <li>
                <a
                  href="/#about"
                  className="text-cream-muted/70 hover:text-gold transition-colors text-sm"
                >
                  About Us
                </a>
              </li>
              <li>
                <Link
                  href="/menu"
                  className="text-cream-muted/70 hover:text-gold transition-colors text-sm"
                >
                  Full Menu
                </Link>
              </li>
              <li>
                <a
                  href="/#location"
                  className="text-cream-muted/70 hover:text-gold transition-colors text-sm"
                >
                  Hours &amp; Location
                </a>
              </li>
              <li>
                <a
                  href="/#contact"
                  className="text-cream-muted/70 hover:text-gold transition-colors text-sm"
                >
                  Contact
                </a>
              </li>
              <li>
                <a
                  href="https://www.ttpizzacamillus.com/services-2"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-cream-muted/70 hover:text-gold transition-colors text-sm"
                >
                  Order Online
                </a>
              </li>
            </ul>
          </div>

          {/* Contact & Fayetteville */}
          <div>
            <h3 className="font-[family-name:var(--font-playfair)] text-lg font-bold text-cream mb-4">
              Get In Touch
            </h3>
            <div className="space-y-2 text-sm text-cream-muted/70">
              <p>5401 West Genesee St</p>
              <p>Camillus, NY 13031</p>
              <p>
                <a
                  href="tel:315-530-1947"
                  className="hover:text-gold transition-colors"
                >
                  (315) 530-1947
                </a>
              </p>
            </div>
            <div className="flex items-center gap-4 mt-4">
              <a
                href="https://www.facebook.com/TwinTrees5401"
                target="_blank"
                rel="noopener noreferrer"
                className="text-cream-muted/70 hover:text-gold transition-colors"
                aria-label="Facebook"
              >
                <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" />
                </svg>
              </a>
            </div>
            <div className="mt-6 p-3 bg-gold/10 rounded-lg border border-gold/20">
              <p className="text-gold text-sm font-bold mb-1">
                Visit Our Fayetteville Location
              </p>
              <Link
                href="https://twin-trees-fayetteville.vercel.app"
                className="text-cream-muted/70 hover:text-gold transition-colors text-xs"
              >
                104 Highbridge St, Fayetteville, NY &rarr;
              </Link>
            </div>
          </div>
        </div>

        <div className="border-t border-red-deep/20 mt-10 pt-6 text-center text-cream-muted/50 text-xs">
          <p>&copy; 2026 Twin Trees Camillus. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}
