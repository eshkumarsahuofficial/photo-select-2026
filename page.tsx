import React from "react";
import Link from "next/link";
import Image from "next/image";
import { ArrowRight, Sparkles, Heart, ShieldCheck, QrCode, MessageCircle, Instagram, Star } from "lucide-react";
import { Navbar } from "@/components/site/navbar";
import { Footer } from "@/components/site/footer";
import { Button } from "@/components/ui/button";
import { STUDIO_INFO, STUDIO_SERVICES, PORTFOLIO_ITEMS, TESTIMONIALS } from "@/lib/studio-data";

export default function HomePage() {
  const featuredServices = STUDIO_SERVICES.slice(0, 6);
  const weddingHighlights = PORTFOLIO_ITEMS.filter((p) => p.category === "Wedding" || p.category === "Pre-Wedding").slice(0, 4);

  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />

      <main className="flex-1">
        {/* Hero */}
        <section className="relative overflow-hidden bg-charcoal-950 text-warm-100">
          <div className="absolute inset-0">
            <Image
              src="https://images.unsplash.com/photo-1519741497674-611481863552?auto=format&fit=crop&w=1800&q=80"
              alt="Capture Studio wedding photography"
              fill
              priority
              className="object-cover opacity-35"
            />
            <div className="absolute inset-0 bg-charcoal-950/55" />
          </div>

          <div className="relative mx-auto max-w-7xl px-4 py-24 sm:px-6 sm:py-32 lg:px-8">
            <div className="max-w-3xl space-y-6">
              <div className="inline-flex items-center gap-2 rounded-full border border-gold-400/40 bg-charcoal-900/70 px-3.5 py-1 text-xs uppercase tracking-[0.2em] text-gold-300">
                <Sparkles className="h-3.5 w-3.5" />
                Capture Studio · Rajnandgaon
              </div>
              <h1 className="font-serif text-4xl font-semibold tracking-tight text-warm-50 sm:text-6xl lg:text-7xl">
                {STUDIO_INFO.tagline}
              </h1>
              <p className="max-w-2xl text-base leading-relaxed text-charcoal-200 sm:text-lg">
                {STUDIO_INFO.description}
              </p>
              <div className="flex flex-wrap gap-3 pt-2">
                <Link href="/contact">
                  <Button variant="gold" size="lg">
                    Book a Photoshoot
                    <ArrowRight className="h-4 w-4" />
                  </Button>
                </Link>
                <Link href="/portfolio">
                  <Button
                    variant="outline"
                    size="lg"
                    className="border-warm-200/30 bg-charcoal-900/50 text-warm-100 hover:bg-charcoal-800"
                  >
                    View Our Work
                  </Button>
                </Link>
              </div>
            </div>
          </div>
        </section>

        {/* Value pillars */}
        <section className="border-b border-border bg-card">
          <div className="mx-auto grid max-w-7xl gap-6 px-4 py-12 sm:grid-cols-3 sm:px-6 lg:px-8">
            <div className="flex items-start gap-4">
              <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-gold-400/15 text-gold-500">
                <Heart className="h-5 w-5" />
              </div>
              <div>
                <h3 className="font-serif text-lg font-semibold">Interactive Photo Selection</h3>
                <p className="mt-1 text-sm text-muted-foreground">
                  Review your wedding gallery on mobile and swipe right to shortlist favourites for your album.
                </p>
              </div>
            </div>
            <div className="flex items-start gap-4">
              <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-gold-400/15 text-gold-500">
                <ShieldCheck className="h-5 w-5" />
              </div>
              <div>
                <h3 className="font-serif text-lg font-semibold">PIN-Protected Private Albums</h3>
                <p className="mt-1 text-sm text-muted-foreground">
                  Every client receives a dedicated, encrypted album link with proof review and design approval.
                </p>
              </div>
            </div>
            <div className="flex items-start gap-4">
              <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-gold-400/15 text-gold-500">
                <QrCode className="h-5 w-5" />
              </div>
              <div>
                <h3 className="font-serif text-lg font-semibold">Instant QR Album Cards</h3>
                <p className="mt-1 text-sm text-muted-foreground">
                  Custom Capture Studio QR cards let families and guests open authorized galleries in one scan.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Featured Portfolio */}
        <section className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-gold-500">
                Featured Portfolio
              </p>
              <h2 className="mt-2 font-serif text-3xl font-semibold sm:text-4xl">
                Timeless Stories in Frame
              </h2>
            </div>
            <Link href="/portfolio" className="text-sm font-medium text-gold-500 hover:underline inline-flex items-center gap-1">
              Explore full portfolio <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {weddingHighlights.map((item) => (
              <Link
                key={item.id}
                href="/portfolio"
                className="group relative overflow-hidden rounded-2xl border border-border bg-card shadow-sm"
              >
                <div className="relative aspect-[4/5] overflow-hidden">
                  <Image
                    src={item.image}
                    alt={item.title}
                    fill
                    sizes="(max-width: 768px) 100vw, 25vw"
                    className="object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                </div>
                <div className="p-4">
                  <span className="text-[11px] uppercase tracking-wider text-gold-500 font-semibold">
                    {item.category} · {item.location}
                  </span>
                  <h3 className="mt-1 font-serif text-lg font-semibold">{item.title}</h3>
                </div>
              </Link>
            ))}
          </div>
        </section>

        {/* Services Preview */}
        <section className="bg-secondary/50 py-20">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.2em] text-gold-500">
                  Our Craft
                </p>
                <h2 className="mt-2 font-serif text-3xl font-semibold sm:text-4xl">
                  Photography, Cinema &amp; Print Lab
                </h2>
              </div>
              <Link href="/services" className="text-sm font-medium text-gold-500 hover:underline inline-flex items-center gap-1">
                View all 12 services <ArrowRight className="h-4 w-4" />
              </Link>
            </div>

            <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {featuredServices.map((service) => (
                <div
                  key={service.id}
                  className="overflow-hidden rounded-2xl border border-border bg-card shadow-sm transition-shadow hover:shadow-md"
                >
                  <div className="relative h-52">
                    <Image
                      src={service.image}
                      alt={service.title}
                      fill
                      sizes="(max-width: 768px) 100vw, 33vw"
                      className="object-cover"
                    />
                  </div>
                  <div className="p-6 space-y-3">
                    <span className="text-xs uppercase tracking-wider text-gold-500 font-semibold">
                      {service.category}
                    </span>
                    <h3 className="font-serif text-xl font-semibold">{service.title}</h3>
                    <p className="text-sm text-muted-foreground line-clamp-2">
                      {service.description}
                    </p>
                    <Link href={`/contact?service=${encodeURIComponent(service.title)}`} className="inline-block pt-1">
                      <Button variant="outline" size="sm">
                        Enquire Now
                      </Button>
                    </Link>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Testimonials */}
        <section className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-gold-500">
              Client Words
            </p>
            <h2 className="mt-2 font-serif text-3xl font-semibold sm:text-4xl">
              Trusted by Families Across Chhattisgarh
            </h2>
          </div>

          <div className="mt-12 grid gap-6 md:grid-cols-3">
            {TESTIMONIALS.map((t) => (
              <div
                key={t.name}
                className="rounded-2xl border border-border bg-card p-6 shadow-sm flex flex-col justify-between space-y-4"
              >
                <div className="space-y-3">
                  <div className="flex gap-1 text-gold-400">
                    {Array.from({ length: 5 }).map((_, i) => (
                      <Star key={i} className="h-4 w-4 fill-current" />
                    ))}
                  </div>
                  <p className="text-sm leading-relaxed text-muted-foreground">
                    &ldquo;{t.quote}&rdquo;
                  </p>
                </div>
                <div className="border-t border-border pt-4">
                  <p className="font-serif text-base font-semibold">{t.name}</p>
                  <p className="text-xs text-muted-foreground">{t.event}</p>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Instagram Strip & CTA */}
        <section className="bg-charcoal-900 text-warm-100 py-16">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="flex flex-col items-start justify-between gap-6 md:flex-row md:items-center">
              <div className="space-y-2">
                <div className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.2em] text-gold-400">
                  <Instagram className="h-4 w-4" />
                  {STUDIO_INFO.instagramHandle}
                </div>
                <h2 className="font-serif text-3xl font-semibold">
                  Ready to Reserve Your Celebration Dates?
                </h2>
                <p className="text-sm text-charcoal-300 max-w-xl">
                  Visit us at {STUDIO_INFO.address} or reach out directly on WhatsApp for wedding packages, pre-wedding shoots, and custom albums.
                </p>
              </div>
              <div className="flex flex-wrap gap-3">
                <a
                  href={`https://wa.me/${STUDIO_INFO.whatsappPrimary}?text=${encodeURIComponent("Hello Capture Studio, I would like to enquire about a photography package.")}`}
                  target="_blank"
                  rel="noreferrer"
                >
                  <Button variant="gold" size="lg">
                    <MessageCircle className="h-4 w-4" />
                    WhatsApp Studio
                  </Button>
                </a>
                <Link href="/contact">
                  <Button
                    variant="outline"
                    size="lg"
                    className="border-charcoal-600 text-warm-100 hover:bg-charcoal-800"
                  >
                    Contact Form
                  </Button>
                </Link>
              </div>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
