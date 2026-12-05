"use client";

import Link from "next/link";
import {
  ArrowRight,
  Building2,
  Compass,
  Paintbrush,
  ClipboardCheck,
  Calculator,
  MapPin,
  Star,
  CheckCircle2,
} from "lucide-react";
import { siteConfig } from "@/data/siteConfig";
import { projects } from "@/data/projects";
import { testimonials } from "@/data/content";
import { QuoteTriggerButton } from "@/components/QuoteHelpers";

export default function HomePage() {
  const featuredProjects = projects.slice(0, 3);
  const featuredReviews = testimonials.slice(0, 2);

  const serviceTiles = [
    {
      href: "/services/architecture",
      icon: Compass,
      tag: "Pan-India Online",
      title: "Architectural Design",
      rate: "From ₹2 / sq.ft.",
      desc: "2D Vastu floor plans, 3D front elevations, structural & MEP drawing sets.",
    },
    {
      href: "/services/construction",
      icon: Building2,
      tag: "Bhilai · Durg · Raipur",
      title: "Turnkey Construction",
      rate: "₹900 – ₹1,700 / sq.ft.",
      desc: "Civil work, Standard, and Premium ready-to-move homes with written brand specs.",
    },
    {
      href: "/services/interior",
      icon: Paintbrush,
      tag: "Bhilai · Raipur",
      title: "Interior Design",
      rate: "Turnkey Execution",
      desc: "Modular kitchens, wardrobes, fluted paneling, ceilings & layered lighting.",
    },
    {
      href: "/services/project-management",
      icon: ClipboardCheck,
      tag: "Owner's Representative",
      title: "Project Management",
      rate: "Approvals & Audits",
      desc: "Nagar Nigam/T&CP sanctions, BOQ control & independent site supervision.",
    },
  ];

  return (
    <div className="bg-canvas">
      {/* 1. CINEMATIC ARCHITECTURAL HERO */}
      <section className="relative h-[824px] max-h-[calc(100vh-72px)] min-h-[720px] overflow-hidden bg-charcoal text-white">
        <video
          autoPlay
          loop
          muted
          playsInline
          poster="/images/hero-villa.jpg"
          className="absolute inset-0 h-full w-full object-cover"
          src="/videos/hero-timelapse.mp4"
        />
        <div className="absolute inset-0 bg-[linear-gradient(90deg,rgba(13,23,59,0.98)_0%,rgba(13,23,59,0.94)_24%,rgba(13,23,59,0.62)_48%,rgba(13,23,59,0.12)_100%)]" />
        <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(8,14,34,0.10)_55%,rgba(8,14,34,0.72)_100%)]" />

        <div className="relative z-10 mx-auto flex h-full max-w-7xl items-center px-5 sm:px-8 lg:px-8">
          <div className="w-full max-w-[520px]">
            <div className="mb-7 flex items-center gap-3 text-[11px] font-bold uppercase tracking-[0.22em] text-brass">
              <span className="h-px w-8 bg-brass" />
              <span>Since 2014 · Bhilai · Durg · Raipur</span>
            </div>

            <h1 className="font-display max-w-[480px] text-[38px] font-bold leading-[1.04] tracking-[-0.045em] text-white sm:text-[46px] lg:text-[52px]">
              <span className="block">Architectural</span>
              <span className="block">Design &amp; Turnkey</span>
              <span className="block">Home Construction</span>
              <span className="block">Built on Transparency</span>
            </h1>

            <p className="mt-6 max-w-[440px] text-sm leading-6 text-white/80 sm:text-base">
              From <strong className="text-white">₹2/sq.ft. Vastu house plans</strong> delivered nationwide to fixed-rate turnkey homes starting at <strong className="text-white">₹1,400/sq.ft.</strong>
            </p>

            <div className="mt-7 flex flex-col gap-3 sm:flex-row">
              <Link
                href="/cost-calculator"
                id="hero-calculator-cta"
                className="inline-flex items-center justify-center gap-2 rounded-lg bg-brass px-5 py-3 text-sm font-bold text-white shadow-lg transition-colors hover:bg-brass-dark"
              >
                <Calculator className="h-4 w-4" />
                Open Cost Calculator
              </Link>
              <Link
                href="/house-plans"
                id="hero-plans-cta"
                className="inline-flex items-center justify-center gap-2 rounded-lg border border-white/30 bg-white/10 px-5 py-3 text-sm font-bold text-white backdrop-blur-sm transition-colors hover:bg-white/20"
              >
                Browse House Plans
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>

            <div className="mt-8 grid grid-cols-2 gap-x-5 gap-y-4 border-t border-white/20 pt-5 sm:grid-cols-4">
              {siteConfig.stats.map((stat) => (
                <div key={stat.label}>
                  <p className="font-display text-xl font-bold text-brass tabular-nums sm:text-2xl">
                    {stat.value}
                  </p>
                  <p className="mt-2 text-[10px] font-semibold text-white/65 sm:text-[11px]">{stat.label}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 2. CORE SERVICES */}
      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-16">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
          <div>
            <p className="text-xs font-bold uppercase tracking-widest text-brass-dark">
              What We Do
            </p>
            <h2 className="text-2xl sm:text-3xl font-bold text-ink mt-1">
              Explore Our Core Services
            </h2>
          </div>
          <Link
            href="/services"
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-brass-dark hover:underline"
          >
            View All Services
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>

        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {serviceTiles.map((s) => {
            const Icon = s.icon;
            return (
              <Link
                key={s.href}
                href={s.href}
                className="group rounded-2xl border border-line bg-surface p-6 flex flex-col justify-between gap-5 hover:border-brass hover:shadow-md transition-all"
              >
                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-brass-soft text-brass-dark">
                      <Icon className="h-5 w-5" />
                    </span>
                    <span className="text-[11px] font-semibold text-ink-muted">{s.tag}</span>
                  </div>
                  <h3 className="text-lg font-bold text-ink group-hover:text-brass-dark transition-colors">
                    {s.title}
                  </h3>
                  <p className="text-xs font-bold text-forest tabular-nums">{s.rate}</p>
                  <p className="text-sm text-ink-secondary leading-relaxed">{s.desc}</p>
                </div>
                <span className="inline-flex items-center gap-1 text-xs font-semibold text-brass-dark">
                  Open {s.title} Page <ArrowRight className="h-3.5 w-3.5" />
                </span>
              </Link>
            );
          })}
        </div>
      </section>

      {/* 3. QUICK TOOLS & PRICING DIRECTORY */}
      <section className="bg-surface border-y border-line py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 grid grid-cols-1 gap-6 md:grid-cols-3">
          <Link
            href="/packages"
            className="group rounded-2xl border border-line bg-canvas p-6 space-y-3 hover:border-brass transition-colors"
          >
            <p className="text-xs font-bold uppercase tracking-wider text-brass-dark">
              Fixed-Rate Contracts
            </p>
            <h3 className="text-xl font-bold text-ink group-hover:text-brass-dark">
              Compare ₹900 / ₹1,400 / ₹1,700 Packages
            </h3>
            <p className="text-sm text-ink-secondary">
              Inspect our full 9-category material &amp; brand specification matrix side-by-side.
            </p>
            <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-brass-dark pt-1">
              Go to Packages Page <ArrowRight className="h-3.5 w-3.5" />
            </span>
          </Link>

          <Link
            href="/cost-calculator"
            className="group rounded-2xl border border-line bg-canvas p-6 space-y-3 hover:border-brass transition-colors"
          >
            <p className="text-xs font-bold uppercase tracking-wider text-brass-dark">
              Instant Budget Tool
            </p>
            <h3 className="text-xl font-bold text-ink group-hover:text-brass-dark">
              Home Construction Cost Calculator
            </h3>
            <p className="text-sm text-ink-secondary">
              Calculate total cost with plot area, floors, compound wall, sump, and milestone schedule.
            </p>
            <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-brass-dark pt-1">
              Open Cost Calculator <ArrowRight className="h-3.5 w-3.5" />
            </span>
          </Link>

          <Link
            href="/house-plans"
            className="group rounded-2xl border border-line bg-canvas p-6 space-y-3 hover:border-brass transition-colors"
          >
            <p className="text-xs font-bold uppercase tracking-wider text-forest">
              Filterable Catalog
            </p>
            <h3 className="text-xl font-bold text-ink group-hover:text-brass-dark">
              Vastu House Plans by Facing &amp; Size
            </h3>
            <p className="text-sm text-ink-secondary">
              Filter East, West, North &amp; South plots (20×40 to 40×60) and customize for ₹2/sq.ft.
            </p>
            <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-brass-dark pt-1">
              Browse House Plans <ArrowRight className="h-3.5 w-3.5" />
            </span>
          </Link>
        </div>
      </section>

      {/* 4. SELECTED BUILT WORK (LINKS TO FULL PORTFOLIO & CASE STUDIES) */}
      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-16">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
          <div>
            <p className="text-xs font-bold uppercase tracking-widest text-brass-dark">
              Featured Case Studies
            </p>
            <h2 className="text-2xl sm:text-3xl font-bold text-ink mt-1">
              Recent Turnkey Homes &amp; 3D-vs-Actual Delivery
            </h2>
          </div>
          <Link
            href="/projects"
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-brass-dark hover:underline"
          >
            Explore Full Portfolio &amp; Ongoing Sites
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>

        <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
          {featuredProjects.map((project) => (
            <Link
              key={project.slug}
              href={`/projects/${project.slug}`}
              className="group flex flex-col rounded-2xl border border-line bg-surface overflow-hidden shadow-xs hover:shadow-md transition-all"
            >
              <div className="relative aspect-[4/3] bg-charcoal overflow-hidden">
                <img
                  src={project.image}
                  alt={`${project.title} in ${project.location}`}
                  className="h-full w-full object-cover group-hover:scale-103 transition-transform duration-500"
                />
                {project.proposedRender && project.actualPhoto && (
                  <span className="absolute bottom-3 left-3 rounded-md bg-charcoal/85 px-2.5 py-1 text-[11px] font-semibold text-white">
                    Includes 3D vs. Actual Slider
                  </span>
                )}
              </div>
              <div className="p-5 space-y-2 flex-1 flex flex-col justify-between">
                <div>
                  <p className="text-xs text-ink-muted flex items-center gap-1">
                    <MapPin className="h-3.5 w-3.5 text-brass" />
                    {project.location}
                  </p>
                  <h3 className="text-base font-bold text-ink group-hover:text-brass-dark mt-1">
                    {project.title}
                  </h3>
                </div>
                <div className="pt-3 border-t border-line flex items-center justify-between text-xs text-ink-muted tabular-nums">
                  {project.builtUpArea && <span>{project.builtUpArea}</span>}
                  <span className="font-semibold text-brass-dark">View Case Study →</span>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* 5. STUDIO CREDIBILITY & REVIEWS PREVIEW + CTA */}
      <section className="bg-surface border-t border-line py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-12">
          <div className="grid grid-cols-1 items-stretch gap-10 lg:grid-cols-2">
            <div className="grid grid-cols-1 gap-4 lg:h-full lg:grid-rows-2">
              <div className="relative aspect-[4/3] overflow-hidden rounded-2xl border border-line bg-canvas lg:aspect-auto">
                <img
                  src="/images/projects/pawan-deshmukh.jpg"
                  alt="Contemporary Villa - Risali, Bhilai"
                  className="absolute inset-0 h-full w-full object-contain lg:object-cover"
                />
              </div>
              <div className="relative aspect-[4/3] overflow-hidden rounded-2xl border border-line bg-canvas lg:aspect-auto">
                <img
                  src="/images/projects/naveeta-dewangan.jpg"
                  alt="Naveeta Dewangan Residence - Ganpati Vihar, Durg"
                  className="absolute inset-0 h-full w-full object-contain lg:object-cover"
                />
              </div>
            </div>

            <div className="space-y-6">
              <div className="relative aspect-[4/3] w-full overflow-hidden rounded-2xl border border-line bg-canvas">
                <img
                  src="/images/founder-portrait.jpg"
                  alt="Rohit Singh, Principal Architect & Founder of RSDC Buildcon"
                  className="absolute inset-0 h-full w-full object-contain"
                />
              </div>
              <div className="space-y-3">
                <p className="text-xs font-bold uppercase tracking-widest text-brass-dark">
                  Architect-Led Studio Since 2014
                </p>
                <h2 className="text-2xl sm:text-3xl font-bold text-ink">
                  Led by {siteConfig.founder.name}, {siteConfig.founder.title}
                </h2>
                <p className="text-sm sm:text-base text-ink-secondary leading-relaxed">
                  {siteConfig.founder.bio}
                </p>
              </div>
              <ul className="space-y-2">
                {siteConfig.founder.credentials.map((c) => (
                  <li key={c} className="flex items-center gap-2 text-sm font-medium text-ink">
                    <CheckCircle2 className="h-4 w-4 text-forest shrink-0" />
                    <span>{c}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            {featuredReviews.map((r) => (
              <div key={r.name} className="rounded-xl border border-line bg-canvas p-4 space-y-2">
                <div className="flex items-center gap-0.5 text-brass">
                  {Array.from({ length: r.rating }).map((_, i) => (
                    <Star key={i} className="h-3.5 w-3.5 fill-current" />
                  ))}
                </div>
                <p className="text-xs text-ink-secondary line-clamp-3">&ldquo;{r.quote}&rdquo;</p>
                <p className="text-xs font-bold text-ink">{r.name} · <span className="font-normal text-ink-muted">{r.location}</span></p>
              </div>
            ))}
          </div>

          <div className="flex flex-wrap gap-3">
            <Link
              href="/about"
              className="rounded-xl border border-line-strong px-5 py-2.5 text-xs font-semibold text-ink hover:bg-canvas"
            >
              About Studio &amp; Reviews →
            </Link>
            <Link
              href="/contact"
              className="rounded-xl bg-charcoal px-5 py-2.5 text-xs font-semibold text-white hover:bg-charcoal-light"
            >
              Contact &amp; Office Locations
            </Link>
            <QuoteTriggerButton className="rounded-xl bg-brass px-5 py-2.5 text-xs font-semibold text-white hover:bg-brass-dark">
              Get Free Quote
            </QuoteTriggerButton>
          </div>
        </div>
      </section>
    </div>
  );
}
