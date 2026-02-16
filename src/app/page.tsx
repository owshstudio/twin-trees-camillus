import Link from "next/link";
import Header from "@/components/Header";
import Footer from "@/components/Footer";

function Hero() {
  return (
    <section className="relative overflow-hidden">
      {/* Background gradient simulating a warm pizzeria atmosphere */}
      <div className="absolute inset-0 bg-gradient-to-br from-brown-dark via-red-deep/80 to-brown-dark" />
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,rgba(185,28,28,0.3),transparent_60%)]" />
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_bottom_left,rgba(212,160,68,0.15),transparent_60%)]" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24 sm:py-32 lg:py-40">
        <div className="text-center">
          <span className="text-6xl sm:text-7xl lg:text-8xl mb-6 block">🍕</span>
          <h1 className="font-[family-name:var(--font-playfair)] text-4xl sm:text-5xl lg:text-7xl font-bold text-cream mb-4 leading-tight">
            Twin Trees
            <span className="block text-gold">Camillus</span>
          </h1>
          <p className="text-cream-muted/90 text-lg sm:text-xl lg:text-2xl font-light tracking-wide mb-2">
            Passion for Pizza | Original Syracuse Style
          </p>
          <p className="text-gold/80 text-sm sm:text-base tracking-widest uppercase mb-10">
            Family Owned Since 1957
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <a
              href="https://www.ttpizzacamillus.com/services-2"
              target="_blank"
              rel="noopener noreferrer"
              className="bg-red-brand hover:bg-red-light text-cream font-bold py-4 px-10 rounded-full transition-all text-lg uppercase tracking-wider shadow-lg shadow-red-brand/30 hover:shadow-red-light/40 hover:scale-105"
            >
              Order Online
            </a>
            <a
              href="tel:315-530-1947"
              className="border-2 border-cream/30 hover:border-gold text-cream hover:text-gold font-bold py-4 px-10 rounded-full transition-all text-lg uppercase tracking-wider"
            >
              Call (315) 530-1947
            </a>
          </div>

          <div className="mt-10 flex items-center justify-center gap-6 text-cream-muted/60 text-sm">
            <span>Delivery ~45 min</span>
            <span className="w-1 h-1 rounded-full bg-gold/50" />
            <span>Pickup ~25-30 min</span>
            <span className="w-1 h-1 rounded-full bg-gold/50" />
            <span>Curbside Available</span>
          </div>
        </div>
      </div>

      {/* Bottom decorative border */}
      <div className="absolute bottom-0 left-0 right-0 h-1 bg-gradient-to-r from-transparent via-gold/50 to-transparent" />
    </section>
  );
}

function About() {
  return (
    <section id="about" className="bg-background py-20 sm:py-28">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* Photo placeholder */}
          <div className="relative">
            <div className="aspect-[4/3] rounded-2xl bg-gradient-to-br from-red-deep via-brown-medium to-brown-dark flex items-center justify-center overflow-hidden">
              <div className="text-center">
                <span className="text-8xl block mb-4">👨‍👩‍👧‍👦</span>
                <p className="text-cream-muted/50 text-sm italic">
                  The Ross Family
                </p>
              </div>
            </div>
            {/* Decorative element */}
            <div className="absolute -bottom-4 -right-4 w-24 h-24 rounded-xl bg-gold/10 border border-gold/20 -z-10" />
          </div>

          {/* Content */}
          <div>
            <p className="text-gold uppercase tracking-widest text-sm font-bold mb-3">
              Our Story
            </p>
            <h2 className="font-[family-name:var(--font-playfair)] text-3xl sm:text-4xl font-bold text-cream mb-6">
              A Syracuse Tradition
              <span className="block text-gold">Since 1957</span>
            </h2>
            <div className="space-y-4 text-cream-muted/80 leading-relaxed">
              <p>
                Twin Trees was established in 1957 and has been serving up its
                legendary Original Syracuse Style pizza for over six decades.
                Now in its third generation of family ownership, Twin Trees has
                grown to nine locations across Central New York, each one
                carrying on the same passion and recipes that started it all.
              </p>
              <p>
                Here in Camillus, owners{" "}
                <strong className="text-cream">Dan and Jessica Ross</strong>{" "}
                carry that tradition forward with pride. They bring the same
                commitment to quality, community, and family values that has
                made Twin Trees a beloved name in Syracuse for generations. From
                our hand-tossed dough to our signature sauce, every pizza is
                made with the care and passion the Ross family puts into
                everything they do.
              </p>
              <p>
                Whether you&apos;re a lifelong Twin Trees fan or trying us for
                the first time, our Camillus location welcomes you like family.
                Come taste what three generations of pizza-making tradition is
                all about.
              </p>
            </div>

            <div className="flex flex-wrap gap-6 mt-8">
              <div className="text-center">
                <span className="font-[family-name:var(--font-playfair)] text-3xl font-bold text-gold">
                  1957
                </span>
                <span className="block text-cream-muted/60 text-xs uppercase tracking-wider mt-1">
                  Established
                </span>
              </div>
              <div className="text-center">
                <span className="font-[family-name:var(--font-playfair)] text-3xl font-bold text-gold">
                  3rd
                </span>
                <span className="block text-cream-muted/60 text-xs uppercase tracking-wider mt-1">
                  Generation
                </span>
              </div>
              <div className="text-center">
                <span className="font-[family-name:var(--font-playfair)] text-3xl font-bold text-gold">
                  9
                </span>
                <span className="block text-cream-muted/60 text-xs uppercase tracking-wider mt-1">
                  Locations
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function MenuPreview() {
  const highlights = [
    { emoji: "🍕", name: "Syracuse Style Pizza", desc: "From 8\" mini to 18\" State Fair", price: "From $9.59" },
    { emoji: "🍔", name: "Black Angus Burgers", desc: "1/2 lb USDA Prime, served with fries", price: "From $13.99" },
    { emoji: "🥪", name: "Specialty Subs", desc: "The Syracuse, The Utica, Phillys & more", price: "From $8.59" },
    { emoji: "🥗", name: "Fresh Salads", desc: "Antipasto, Caesar, Crispy Chicken & more", price: "From $3.99" },
    { emoji: "🍟", name: "Appetizers", desc: "Garlic knots, loaded fries, boom boom shrimp", price: "From $4.59" },
    { emoji: "🍗", name: "Chicken Sandwiches", desc: "Classic, Buffalo, Texan & more on brioche", price: "From $8.99" },
  ];

  return (
    <section className="bg-brown-dark py-20 sm:py-28">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-14">
          <p className="text-gold uppercase tracking-widest text-sm font-bold mb-3">
            What We Serve
          </p>
          <h2 className="font-[family-name:var(--font-playfair)] text-3xl sm:text-4xl font-bold text-cream mb-4">
            Our Menu
          </h2>
          <p className="text-cream-muted/70 max-w-2xl mx-auto">
            From our legendary Original Syracuse Style pizza to hand-breaded
            chicken, sizzling Philly subs, and juicy Black Angus burgers —
            there&apos;s something for everyone.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {highlights.map((item) => (
            <div
              key={item.name}
              className="bg-brown-medium/50 border border-red-deep/20 rounded-xl p-6 hover:border-gold/30 transition-all group"
            >
              <span className="text-4xl block mb-3">{item.emoji}</span>
              <h3 className="font-[family-name:var(--font-playfair)] text-lg font-bold text-cream mb-1 group-hover:text-gold transition-colors">
                {item.name}
              </h3>
              <p className="text-cream-muted/60 text-sm mb-3">{item.desc}</p>
              <p className="text-gold font-bold text-sm">{item.price}</p>
            </div>
          ))}
        </div>

        <div className="text-center mt-10">
          <Link
            href="/menu"
            className="inline-block bg-red-brand hover:bg-red-light text-cream font-bold py-3 px-8 rounded-full transition-all text-sm uppercase tracking-wider"
          >
            View Full Menu
          </Link>
        </div>

        {/* Discount note */}
        <div className="mt-8 flex flex-col sm:flex-row items-center justify-center gap-4 text-sm text-cream-muted/60">
          <span className="bg-gold/10 border border-gold/20 text-gold px-4 py-1.5 rounded-full">
            5% Cash Discount on All Orders
          </span>
          <span className="bg-gold/10 border border-gold/20 text-gold px-4 py-1.5 rounded-full">
            10% Off Orders of $150+
          </span>
        </div>
      </div>
    </section>
  );
}

function Gallery() {
  const placeholders = [
    { gradient: "from-red-deep to-brown-medium", emoji: "🍕", label: "Fresh pizza from the oven" },
    { gradient: "from-brown-medium to-red-deep", emoji: "🍝", label: "Homemade Italian favorites" },
    { gradient: "from-gold/30 to-brown-dark", emoji: "🏠", label: "Our warm dining room" },
    { gradient: "from-red-brand/40 to-brown-dark", emoji: "🍔", label: "Juicy Black Angus burgers" },
    { gradient: "from-brown-dark to-red-deep/60", emoji: "🥗", label: "Crispy fresh salads" },
    { gradient: "from-red-deep/60 to-gold/20", emoji: "👨‍🍳", label: "Our kitchen crew" },
  ];

  return (
    <section id="gallery" className="bg-background py-20 sm:py-28">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-14">
          <p className="text-gold uppercase tracking-widest text-sm font-bold mb-3">
            Take a Look
          </p>
          <h2 className="font-[family-name:var(--font-playfair)] text-3xl sm:text-4xl font-bold text-cream">
            Photo Gallery
          </h2>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
          {placeholders.map((item, i) => (
            <div
              key={i}
              className={`aspect-square rounded-xl bg-gradient-to-br ${item.gradient} flex flex-col items-center justify-center group hover:scale-[1.02] transition-transform`}
            >
              <span className="text-5xl sm:text-6xl mb-2 group-hover:scale-110 transition-transform">
                {item.emoji}
              </span>
              <p className="text-cream-muted/50 text-xs sm:text-sm italic px-4 text-center">
                {item.label}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function Location() {
  return (
    <section id="location" className="bg-brown-dark py-20 sm:py-28">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-14">
          <p className="text-gold uppercase tracking-widest text-sm font-bold mb-3">
            Find Us
          </p>
          <h2 className="font-[family-name:var(--font-playfair)] text-3xl sm:text-4xl font-bold text-cream">
            Location &amp; Hours
          </h2>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10">
          {/* Map */}
          <div className="rounded-xl overflow-hidden border border-red-deep/20 aspect-[4/3] lg:aspect-auto">
            <iframe
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d2924.4!2d-76.2191!3d43.0396!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x89d9f5b8e1e1e1e1%3A0x1234567890abcdef!2s5401+W+Genesee+St%2C+Camillus%2C+NY+13031!5e0!3m2!1sen!2sus!4v1700000000000"
              width="100%"
              height="100%"
              style={{ border: 0, minHeight: "350px" }}
              allowFullScreen
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              title="Twin Trees Camillus location map"
            />
          </div>

          {/* Info */}
          <div className="space-y-8">
            {/* Address */}
            <div>
              <h3 className="font-[family-name:var(--font-playfair)] text-xl font-bold text-cream mb-3">
                Address
              </h3>
              <p className="text-cream-muted/80">
                5401 West Genesee St
                <br />
                Camillus, NY 13031
              </p>
              <a
                href="tel:315-530-1947"
                className="text-gold hover:text-gold-light transition-colors font-bold mt-2 inline-block"
              >
                (315) 530-1947
              </a>
            </div>

            {/* Hours */}
            <div>
              <h3 className="font-[family-name:var(--font-playfair)] text-xl font-bold text-cream mb-3">
                Hours
              </h3>
              <div className="space-y-2 text-cream-muted/80">
                <div className="flex justify-between max-w-xs">
                  <span>Monday - Thursday</span>
                  <span className="text-cream">11am - 9pm</span>
                </div>
                <div className="flex justify-between max-w-xs">
                  <span>Friday - Saturday</span>
                  <span className="text-cream">11am - 10pm</span>
                </div>
                <div className="flex justify-between max-w-xs">
                  <span>Sunday</span>
                  <span className="text-cream">12pm - 9pm</span>
                </div>
              </div>
            </div>

            {/* Order info */}
            <div className="bg-brown-medium/50 border border-red-deep/20 rounded-xl p-5">
              <h3 className="font-[family-name:var(--font-playfair)] text-lg font-bold text-cream mb-2">
                Ordering Info
              </h3>
              <ul className="text-cream-muted/70 text-sm space-y-1.5">
                <li>Delivery wait: ~45 minutes</li>
                <li>Pickup wait: ~25-30 minutes</li>
                <li>Curbside pickup available — call when you arrive</li>
              </ul>
            </div>

            {/* Fayetteville cross-link */}
            <div className="bg-gold/10 border border-gold/20 rounded-xl p-5">
              <h3 className="font-[family-name:var(--font-playfair)] text-lg font-bold text-gold mb-2">
                Visit Our Fayetteville Location
              </h3>
              <p className="text-cream-muted/70 text-sm mb-2">
                104 Highbridge St, Fayetteville, NY 13066
              </p>
              <p className="text-cream-muted/70 text-sm mb-3">
                (315) 632-4777
              </p>
              <Link
                href="https://twin-trees-fayetteville.vercel.app"
                className="inline-block text-gold hover:text-gold-light transition-colors text-sm font-bold"
              >
                Visit Fayetteville Site &rarr;
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function Contact() {
  return (
    <section id="contact" className="bg-background py-20 sm:py-28">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-14">
          <p className="text-gold uppercase tracking-widest text-sm font-bold mb-3">
            Reach Out
          </p>
          <h2 className="font-[family-name:var(--font-playfair)] text-3xl sm:text-4xl font-bold text-cream">
            Contact Us
          </h2>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {/* Contact Form */}
          <div className="bg-brown-dark border border-red-deep/20 rounded-2xl p-8">
            <form className="space-y-5">
              <div>
                <label
                  htmlFor="name"
                  className="block text-cream-muted text-sm font-medium mb-1.5"
                >
                  Name
                </label>
                <input
                  type="text"
                  id="name"
                  name="name"
                  className="w-full bg-brown-medium/50 border border-red-deep/20 rounded-lg px-4 py-3 text-cream placeholder-cream-muted/40 focus:outline-none focus:border-gold/50 transition-colors"
                  placeholder="Your name"
                />
              </div>
              <div>
                <label
                  htmlFor="email"
                  className="block text-cream-muted text-sm font-medium mb-1.5"
                >
                  Email
                </label>
                <input
                  type="email"
                  id="email"
                  name="email"
                  className="w-full bg-brown-medium/50 border border-red-deep/20 rounded-lg px-4 py-3 text-cream placeholder-cream-muted/40 focus:outline-none focus:border-gold/50 transition-colors"
                  placeholder="you@email.com"
                />
              </div>
              <div>
                <label
                  htmlFor="message"
                  className="block text-cream-muted text-sm font-medium mb-1.5"
                >
                  Message
                </label>
                <textarea
                  id="message"
                  name="message"
                  rows={5}
                  className="w-full bg-brown-medium/50 border border-red-deep/20 rounded-lg px-4 py-3 text-cream placeholder-cream-muted/40 focus:outline-none focus:border-gold/50 transition-colors resize-none"
                  placeholder="How can we help?"
                />
              </div>
              <button
                type="submit"
                className="w-full bg-red-brand hover:bg-red-light text-cream font-bold py-3 px-6 rounded-lg transition-colors text-sm uppercase tracking-wider"
              >
                Send Message
              </button>
            </form>
          </div>

          {/* Contact info */}
          <div className="space-y-8">
            <div>
              <h3 className="font-[family-name:var(--font-playfair)] text-xl font-bold text-cream mb-3">
                Get in Touch
              </h3>
              <p className="text-cream-muted/70 leading-relaxed">
                Have a question about our menu, want to book a large order, or
                just want to tell us how much you love our pizza? We&apos;d love
                to hear from you!
              </p>
            </div>

            <div className="space-y-4">
              <div className="flex items-start gap-4">
                <span className="text-2xl">📞</span>
                <div>
                  <p className="text-cream font-bold">Phone</p>
                  <a
                    href="tel:315-530-1947"
                    className="text-cream-muted/70 hover:text-gold transition-colors"
                  >
                    (315) 530-1947
                  </a>
                </div>
              </div>
              <div className="flex items-start gap-4">
                <span className="text-2xl">📍</span>
                <div>
                  <p className="text-cream font-bold">Address</p>
                  <p className="text-cream-muted/70">
                    5401 West Genesee St, Camillus, NY 13031
                  </p>
                </div>
              </div>
              <div className="flex items-start gap-4">
                <span className="text-2xl">📘</span>
                <div>
                  <p className="text-cream font-bold">Facebook</p>
                  <a
                    href="https://www.facebook.com/TwinTrees5401"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-cream-muted/70 hover:text-gold transition-colors"
                  >
                    @TwinTrees5401
                  </a>
                </div>
              </div>
            </div>

            {/* Quick order CTA */}
            <div className="bg-red-deep/30 border border-red-brand/30 rounded-xl p-6 text-center">
              <p className="font-[family-name:var(--font-playfair)] text-lg font-bold text-cream mb-2">
                Ready to Order?
              </p>
              <p className="text-cream-muted/70 text-sm mb-4">
                Skip the wait, order online now!
              </p>
              <a
                href="https://www.ttpizzacamillus.com/services-2"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-block bg-red-brand hover:bg-red-light text-cream font-bold py-3 px-8 rounded-full transition-all text-sm uppercase tracking-wider"
              >
                Order Online
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default function Home() {
  return (
    <>
      <Header />
      <main>
        <Hero />
        <About />
        <MenuPreview />
        <Gallery />
        <Location />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
