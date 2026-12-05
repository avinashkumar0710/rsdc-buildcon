import type { Metadata } from "next";
import Link from "next/link";
import { CheckCircle2, ArrowRight, ShieldCheck, Building2, Compass, Star, Play } from "lucide-react";
import { siteConfig, officeLocations } from "@/data/siteConfig";
import { testimonials, youtubeTours } from "@/data/content";
import { QuoteTriggerButton } from "@/components/QuoteHelpers";
import { MaterialPartnerMarquee } from "@/components/MaterialPartnerMarquee";

export const metadata: Metadata = {
  title: "About RSDC Buildcon — Architect Rohit Singh, Reviews & Studio Credentials",
  description:
    "Founded in 2014 by Principal Architect Rohit Singh in Bhilai, RSDC Buildcon has delivered 200+ architectural designs across India and 15+ turnkey homes in Bhilai, Durg & Raipur.",
  alternates: { canonical: "/about" },
};

export default function AboutPage() {
  return (
    <div className="bg-canvas pb-20">
      <section className="bg-charcoal text-white py-16 border-b border-white/10">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-4">
          <p className="text-xs font-bold uppercase tracking-widest text-brass">
            Building Homes, Building Trust Since {siteConfig.foundedYear}
          </p>
          <h1 className="font-display text-3xl sm:text-5xl font-bold text-white max-w-3xl">
            An Architect-Led Construction Studio Built on Zero-Surprise Delivery
          </h1>
          <p className="text-sm sm:text-base text-white/75 max-w-2xl">
            Based in Supela, Bhilai, RSDC Buildcon bridges visionary architectural design and disciplined on-ground civil construction.
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-16 space-y-16">
        {/* Founder Section */}
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 items-center">
          <div className="lg:col-span-5">
            <div className="overflow-hidden rounded-2xl border border-line bg-surface shadow-md aspect-[4/3]">
              <img
                src="/images/founder-portrait.jpg"
                alt="Rohit Singh, Principal Architect & Founder of RSDC Buildcon"
                className="h-full w-full object-cover"
              />
            </div>
          </div>

          <div className="lg:col-span-7 space-y-5">
            <p className="text-xs font-bold uppercase tracking-widest text-brass-dark">
              Founder &amp; Principal Architect
            </p>
            <h2 className="text-3xl font-bold text-ink">{siteConfig.founder.name}</h2>
            <p className="text-sm sm:text-base text-ink-secondary leading-relaxed">
              {siteConfig.founder.bio}
            </p>
            <p className="text-sm sm:text-base text-ink-secondary leading-relaxed">
              Over the past {siteConfig.yearsExperience} years, our studio has expanded from local architectural consultancy in Bhilai and Durg to full-service turnkey home construction across Raipur and online Vastu house-plan delivery for homeowners throughout India.
            </p>
            <ul className="space-y-2.5">
              {siteConfig.founder.credentials.map((cred) => (
                <li key={cred} className="flex items-center gap-2.5 text-sm font-medium text-ink">
                  <CheckCircle2 className="h-4 w-4 text-forest shrink-0" />
                  <span>{cred}</span>
                </li>
              ))}
            </ul>
            <QuoteTriggerButton
              className="inline-flex items-center gap-2 rounded-xl bg-brass px-6 py-3 text-sm font-semibold text-white hover:bg-brass-dark"
            >
              Book a Studio Meeting
              <ArrowRight className="h-4 w-4" />
            </QuoteTriggerButton>
          </div>
        </div>

        {/* Studio Disciplines */}
        <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
          <div className="rounded-2xl border border-line bg-surface p-6 space-y-3">
            <Compass className="h-6 w-6 text-brass" />
            <h3 className="text-lg font-bold text-ink">Architectural &amp; Vastu Studio</h3>
            <p className="text-sm text-ink-secondary">
              Dedicated architects and CAD/3D visualizers crafting functional, climate-responsive floor plans and elevations tailored to Indian family life.
            </p>
          </div>
          <div className="rounded-2xl border border-line bg-surface p-6 space-y-3">
            <Building2 className="h-6 w-6 text-brass" />
            <h3 className="text-lg font-bold text-ink">Civil &amp; Structural Engineering</h3>
            <p className="text-sm text-ink-secondary">
              Qualified structural consultants and full-time site supervisors enforcing concrete mix accuracy, steel checks, curing, and waterproofing.
            </p>
          </div>
          <div className="rounded-2xl border border-line bg-surface p-6 space-y-3">
            <ShieldCheck className="h-6 w-6 text-brass" />
            <h3 className="text-lg font-bold text-ink">Transparent Procurement &amp; PMC</h3>
            <p className="text-sm text-ink-secondary">
              Direct tie-ups with certified national material brands ensuring genuine materials at fixed package rates with documented stage billing.
            </p>
          </div>
        </div>

        {/* Walkthrough Videos */}
        <div className="space-y-6">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
            <div>
              <p className="text-xs font-bold uppercase tracking-widest text-brass-dark">Real Home Tours</p>
              <h2 className="text-2xl sm:text-3xl font-bold text-ink mt-1">Project Walkthrough Videos</h2>
            </div>
            <a
              href={siteConfig.socials.youtube}
              target="_blank"
              rel="noopener noreferrer"
              className="text-xs font-semibold text-brass-dark hover:underline"
            >
              Visit YouTube Channel →
            </a>
          </div>
          <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
            {youtubeTours.map((tour) => (
              <a
                key={tour.title}
                href={tour.url}
                target="_blank"
                rel="noopener noreferrer"
                className="group rounded-2xl border border-line bg-surface overflow-hidden hover:shadow-md transition-shadow"
              >
                <div className="relative aspect-[16/10] bg-charcoal overflow-hidden">
                  <img src={tour.thumbnail} alt={tour.title} className="h-full w-full object-cover opacity-85 group-hover:scale-103 transition-transform duration-500" />
                  <div className="absolute inset-0 flex items-center justify-center">
                    <span className="flex h-12 w-12 items-center justify-center rounded-full bg-white/95 text-charcoal shadow-lg group-hover:bg-brass group-hover:text-white transition-colors">
                      <Play className="h-5 w-5 fill-current ml-0.5" />
                    </span>
                  </div>
                  <span className="absolute bottom-2.5 right-2.5 rounded-md bg-charcoal/85 px-2 py-0.5 text-[11px] font-semibold text-white tabular-nums">
                    {tour.duration}
                  </span>
                </div>
                <div className="p-4">
                  <p className="text-[11px] font-semibold uppercase tracking-wider text-brass-dark">{tour.specs}</p>
                  <h3 className="text-sm font-bold text-ink mt-1 leading-snug">{tour.title}</h3>
                </div>
              </a>
            ))}
          </div>
        </div>

        {/* Verified Client Reviews */}
        <div className="space-y-6">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
            <div>
              <p className="text-xs font-bold uppercase tracking-widest text-forest">Verified Reviews</p>
              <h2 className="text-2xl sm:text-3xl font-bold text-ink mt-1">What Homeowners Say About RSDC Buildcon</h2>
            </div>
            <a
              href={siteConfig.socials.googleReviews}
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-xl border border-line-strong bg-surface px-4 py-2 text-xs font-semibold text-ink hover:border-brass"
            >
              Read &amp; Leave Google Review
            </a>
          </div>
          <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
            {testimonials.map((t) => (
              <div key={t.name} className="rounded-2xl border border-line bg-surface p-6 flex flex-col justify-between gap-4">
                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-0.5 text-brass">
                      {Array.from({ length: t.rating }).map((_, i) => (
                        <Star key={i} className="h-4 w-4 fill-current" />
                      ))}
                    </div>
                    <span className="rounded-md bg-canvas border border-line px-2.5 py-0.5 text-[11px] font-semibold text-ink-muted">
                      {t.projectType}
                    </span>
                  </div>
                  <p className="text-sm text-ink-secondary leading-relaxed">&ldquo;{t.quote}&rdquo;</p>
                </div>
                <div className="pt-3 border-t border-line">
                  <p className="text-sm font-bold text-ink">{t.name}</p>
                  <p className="text-xs text-ink-muted">{t.location}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Regional Footprint */}
        <div className="rounded-2xl border border-line bg-surface p-6 sm:p-8 space-y-6">
          <div>
            <h2 className="text-2xl font-bold text-ink">Regional Presence &amp; Partner Locations</h2>
            <p className="text-sm text-ink-secondary mt-1">
              Click any city to open its dedicated local page with verified address and map link.
            </p>
          </div>
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-5">
            {officeLocations.map((loc) => (
              <Link
                key={loc.slug}
                href={`/locations/${loc.slug}`}
                className="rounded-xl border border-line bg-canvas p-4 hover:border-brass transition-colors"
              >
                <span className="text-[11px] font-bold uppercase tracking-wider text-brass-dark">
                  {loc.role}
                </span>
                <p className="text-base font-bold text-ink mt-1">{loc.city}</p>
                <p className="text-xs text-ink-muted">{loc.state}</p>
                <p className="text-xs font-semibold text-ink mt-2 tabular-nums">{loc.phone}</p>
              </Link>
            ))}
          </div>
        </div>

        {/* Material Brands */}
        <div className="text-center space-y-5">
          <p className="text-xs font-semibold uppercase tracking-widest text-ink-muted">
            Certified Material Brands Used Across Our Sites
          </p>
          <MaterialPartnerMarquee />
        </div>
      </section>
    </div>
  );
}
