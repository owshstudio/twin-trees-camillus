"use client";

import { useState } from "react";
import Link from "next/link";

export default function Header() {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <>
      {/* Fayetteville cross-link banner */}
      <div className="bg-gold text-brown-dark text-center text-sm font-bold py-2 px-4">
        <Link
          href="https://twin-trees-fayetteville.vercel.app"
          className="hover:underline"
        >
          Visit Our Fayetteville Location &rarr;
        </Link>
      </div>

      <header className="sticky top-0 z-50 bg-brown-dark/95 backdrop-blur-sm border-b border-red-deep/30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16 sm:h-20">
            {/* Logo / Name */}
            <Link href="/" className="flex items-center gap-3 shrink-0">
              <span className="text-3xl">🍕</span>
              <div>
                <span className="font-[family-name:var(--font-playfair)] text-xl sm:text-2xl font-bold text-cream">
                  Twin Trees
                </span>
                <span className="block text-xs text-gold tracking-widest uppercase">
                  Camillus
                </span>
              </div>
            </Link>

            {/* Desktop nav */}
            <nav className="hidden md:flex items-center gap-8">
              <a
                href="/#about"
                className="text-cream-muted hover:text-gold transition-colors text-sm font-medium uppercase tracking-wider"
              >
                About
              </a>
              <Link
                href="/menu"
                className="text-cream-muted hover:text-gold transition-colors text-sm font-medium uppercase tracking-wider"
              >
                Menu
              </Link>
              <a
                href="/#gallery"
                className="text-cream-muted hover:text-gold transition-colors text-sm font-medium uppercase tracking-wider"
              >
                Gallery
              </a>
              <a
                href="/#location"
                className="text-cream-muted hover:text-gold transition-colors text-sm font-medium uppercase tracking-wider"
              >
                Location
              </a>
              <a
                href="/#contact"
                className="text-cream-muted hover:text-gold transition-colors text-sm font-medium uppercase tracking-wider"
              >
                Contact
              </a>
              <a
                href="https://www.ttpizzacamillus.com/services-2"
                target="_blank"
                rel="noopener noreferrer"
                className="bg-red-brand hover:bg-red-light text-cream font-bold py-2 px-5 rounded-full transition-colors text-sm uppercase tracking-wider"
              >
                Order Online
              </a>
            </nav>

            {/* Mobile menu button */}
            <button
              onClick={() => setMobileOpen(!mobileOpen)}
              className="md:hidden text-cream p-2"
              aria-label="Toggle menu"
            >
              {mobileOpen ? (
                <svg
                  className="w-6 h-6"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M6 18L18 6M6 6l12 12"
                  />
                </svg>
              ) : (
                <svg
                  className="w-6 h-6"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M4 6h16M4 12h16M4 18h16"
                  />
                </svg>
              )}
            </button>
          </div>
        </div>

        {/* Mobile nav */}
        {mobileOpen && (
          <nav className="md:hidden bg-brown-dark border-t border-red-deep/30 px-4 pb-4">
            <div className="flex flex-col gap-3 pt-3">
              <a
                href="/#about"
                onClick={() => setMobileOpen(false)}
                className="text-cream-muted hover:text-gold transition-colors text-sm font-medium uppercase tracking-wider py-2"
              >
                About
              </a>
              <Link
                href="/menu"
                onClick={() => setMobileOpen(false)}
                className="text-cream-muted hover:text-gold transition-colors text-sm font-medium uppercase tracking-wider py-2"
              >
                Menu
              </Link>
              <a
                href="/#gallery"
                onClick={() => setMobileOpen(false)}
                className="text-cream-muted hover:text-gold transition-colors text-sm font-medium uppercase tracking-wider py-2"
              >
                Gallery
              </a>
              <a
                href="/#location"
                onClick={() => setMobileOpen(false)}
                className="text-cream-muted hover:text-gold transition-colors text-sm font-medium uppercase tracking-wider py-2"
              >
                Location
              </a>
              <a
                href="/#contact"
                onClick={() => setMobileOpen(false)}
                className="text-cream-muted hover:text-gold transition-colors text-sm font-medium uppercase tracking-wider py-2"
              >
                Contact
              </a>
              <a
                href="https://www.ttpizzacamillus.com/services-2"
                target="_blank"
                rel="noopener noreferrer"
                className="bg-red-brand hover:bg-red-light text-cream font-bold py-3 px-5 rounded-full transition-colors text-sm uppercase tracking-wider text-center mt-2"
              >
                Order Online
              </a>
            </div>
          </nav>
        )}
      </header>
    </>
  );
}
