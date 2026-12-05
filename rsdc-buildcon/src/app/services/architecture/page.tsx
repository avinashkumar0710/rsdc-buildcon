import type { Metadata } from "next";
import Link from "next/link";
import { CheckCircle2, ArrowRight, ExternalLink, FileDown, MessageCircle, Phone } from "lucide-react";
import { designOnlyPackages } from "@/data/packages";
import { getWhatsAppUrl } from "@/data/siteConfig";
import { QuoteTriggerButton } from "@/components/QuoteHelpers";

export const metadata: Metadata = {
  title: "Architectural Design & Vastu House Plans (₹2/sqft Pan-India)",
  description:
    "Custom 2D Vastu floor plans (₹2/sqft, min ₹2,000), 3D front elevations, structural RCC, electrical, and plumbing working drawings for residential, commercial & farmhouse plots across India.",
  alternates: { canonical: "/services/architecture" },
};

const deliverables = [
  { name: "2D Vastu Floor Plans", image: "/images/hero-isometric-cutaway.jpg", desc: "Detailed room dimensions, furniture layout, Vastu zone optimization, and setback compliance starting at ₹2/sq.ft. (min ₹2,000).", sampleHref: "https://drive.google.com/file/d/1j9Yz6cYeUwC5nK8h_D4vQRrO-M4Uusb6/view?usp=sharing", sampleLabel: "View floor plan sample" },
  { name: "3D Exterior Front Elevation", image: "/images/proposed-3d-duplex.jpg", desc: "Photorealistic daylight & twilight renders with exact material, stone, louver, and lighting specifications.", sampleHref: "/design/residential", sampleLabel: "Explore residential designs" },
  { name: "Architectural Working Drawings", image: "/images/hero-steadicam-build.jpg", desc: "Mason-ready center-line layouts, brickwork dimensions, door/window schedules, and staircase sections.", sampleHref: "https://drive.google.com/file/d/1blnVsmRS561UuG7mLeSxMu0pPa91xNtH/view?usp=sharing", sampleLabel: "View working drawing sample" },
  { name: "Structural RCC Drawings", image: "/images/ongoing-rcc-site.jpg", desc: "Engineered footing, column, plinth beam, lintel, and roof slab bar-bending details for seismic safety.", sampleHref: "https://drive.google.com/file/d/1Db-CQRvJAqp533HuF7ImwP09P0Y2GXxV/view?usp=sharing", sampleLabel: "View structure drawing sample" },
  { name: "Electrical & Lighting Layouts", image: "/images/hero-steadicam-build.jpg", desc: "Switchboard heights, AC/geyser load circuits, concealed conduit routing, and cove lighting plans.", sampleHref: "https://drive.google.com/file/d/1SYP9PNkye81EDTGY3sOu5GAv9eDtJSar/view?usp=sharing", sampleLabel: "View electrical drawing sample" },
  { name: "Plumbing & Drainage Plans", image: "/images/hero-isometric-cutaway.jpg", desc: "Cold/hot CPVC supply lines, rainwater harvesting, septic/sewer gradients, and overhead tank sizing.", sampleHref: "https://drive.google.com/file/d/1vv_IQ89RAuFhoMg5R8u0qdMG_-veHouB/view?usp=drive_link", sampleLabel: "View plumbing drawing sample" },
];

const typologies = [
  { title: "Residential Houses & Duplexes", image: "/images/proposed-3d-duplex.jpg", desc: "20×40 urban duplexes to 40×60 custom villas engineered for natural ventilation and Vastu balance.", href: "/design/residential" },
  { title: "Commercial Buildings & Healthcare", image: "/images/commercial-render.jpg", desc: "Multi-specialty hospitals, clinics, schools, and retail complexes with code-compliant circulation.", href: "/design/commercial" },
  { title: "Weekend Farm Houses", image: "/images/farmhouse-render.jpg", desc: "Courtyard pavilions, shaded verandahs, and plunge-pool retreats harmonized with natural landscapes.", href: "/design/farm-house" },
];

const designProcess = [
  { step: "01", title: "Meet the team", image: "/images/founder-portrait.jpg", desc: "Share your site details, project goals, and the priorities that will shape the design." },
  { step: "02", title: "Discuss requirements & budget", image: "/images/hero-isometric-cutaway.jpg", desc: "Agree on the scope, design needs, and a budget range before work begins." },
  { step: "03", title: "Develop the design concept", image: "/images/proposed-3d-duplex.jpg", desc: "Review the proposed layout and design direction, then refine it with your feedback." },
  { step: "04", title: "Prepare estimates & BOQ", image: "/images/ongoing-rcc-site.jpg", desc: "Prepare quantity and cost details to support planning for construction." },
  { step: "05", title: "Prepare plan-sanction drawings", image: "/images/commercial-render.jpg", desc: "Prepare the drawings and documentation needed for local plan-sanction submission." },
  { step: "06", title: "Move into construction", image: "/images/actual-completed-duplex.jpg", desc: "Take approved drawings into execution with RSDC's construction services, if desired." },
];

export default function ArchitectureServicePage() {
  return (
    <div className="bg-canvas pb-20">
      <div className="border-b border-line bg-surface">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-4 flex items-center gap-2 text-xs text-ink-muted">
          <Link href="/" className="hover:text-ink">Home</Link>
          <span>/</span>
          <Link href="/services" className="hover:text-ink">Services</Link>
          <span>/</span>
          <span className="text-ink font-semibold">Architectural Design</span>
        </div>
      </div>

      <section className="bg-charcoal text-white py-14 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 grid grid-cols-1 gap-10 lg:grid-cols-12 items-center">
          <div className="lg:col-span-7 space-y-5">
            <p className="text-xs font-bold uppercase tracking-widest text-brass">
              Pan-India &amp; Global Online Studio
            </p>
            <h1 className="font-display text-3xl sm:text-5xl font-bold text-white leading-tight">
              Architectural Design &amp; Vastu House Planning
            </h1>
            <p className="text-sm sm:text-base text-white/80 leading-relaxed max-w-2xl">
              Precision build-ready architectural drawings for residential plots, commercial buildings, and farmhouses—delivered online across India and for NRI homeowners worldwide.
            </p>
            <div className="flex flex-wrap gap-3 pt-2">
              <QuoteTriggerButton
                prefill={{ service: "Architectural Design" }}
                className="inline-flex items-center gap-2 rounded-xl bg-brass px-6 py-3 text-sm font-semibold text-white hover:bg-brass-dark"
              >
                Order Custom Floor Plan
                <ArrowRight className="h-4 w-4" />
              </QuoteTriggerButton>
              <Link
                href="/house-plans"
                className="inline-flex items-center gap-2 rounded-xl border border-white/25 px-5 py-3 text-sm font-semibold text-white hover:bg-white/10"
              >
                Browse Ready House Plans
              </Link>
            </div>
          </div>
          <div className="lg:col-span-5">
            <div className="overflow-hidden rounded-2xl border border-white/15 aspect-[4/3] shadow-xl">
              <img src="/images/proposed-3d-duplex.jpg" alt="Modern 3D architectural residential elevation" className="h-full w-full object-cover" />
            </div>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-16 space-y-16">
        {/* Typologies */}
        <div className="space-y-6">
          <h2 className="text-2xl sm:text-3xl font-bold text-ink">Diverse Project Offerings</h2>
          <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
            {typologies.map((t) => (
              <Link key={t.title} href={t.href} className="group rounded-2xl border border-line bg-surface overflow-hidden transition-shadow hover:shadow-md">
                <div className="aspect-[4/3] bg-charcoal">
                  <img src={t.image} alt={t.title} className="h-full w-full object-cover" />
                </div>
                <div className="p-5 space-y-1.5">
                  <h3 className="flex items-center justify-between gap-2 text-base font-bold text-ink group-hover:text-brass-dark">
                    {t.title}
                    <ArrowRight className="h-4 w-4 shrink-0" />
                  </h3>
                  <p className="text-sm text-ink-secondary">{t.desc}</p>
                </div>
              </Link>
            ))}
          </div>
        </div>

        {/* 6 Deliverables */}
        <div className="space-y-6">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
            <h2 className="text-2xl sm:text-3xl font-bold text-ink">6 Core Architectural Deliverables</h2>
            <a
              href={getWhatsAppUrl("Hi RSDC Buildcon, please share a redacted Sample 2D/3D/Structural Drawing Set PDF.")}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-xl border border-line-strong bg-surface px-4 py-2.5 text-xs font-semibold text-ink hover:border-brass"
            >
              <FileDown className="h-4 w-4 text-brass" />
              Request Sample Drawing Set PDF
            </a>
          </div>
          <div className="space-y-4">
            {deliverables.map((d) => (
              <div key={d.name} className="grid overflow-hidden rounded-2xl border border-line bg-charcoal text-white shadow-sm sm:grid-cols-[minmax(0,0.8fr)_minmax(0,1.6fr)]">
                <div
                  role="img"
                  aria-label={d.name}
                  style={{ backgroundImage: `url("${d.image}")` }}
                  className="min-h-52 bg-cover bg-center sm:min-h-full"
                />
                <div className="flex flex-col justify-center space-y-3 p-6">
                  <h3 className="text-base font-bold text-white flex items-start gap-2">
                    <CheckCircle2 className="h-4 w-4 text-brass shrink-0 mt-1" />
                    <span>{d.name}</span>
                  </h3>
                  <p className="text-sm text-white/90 leading-relaxed">{d.desc}</p>
                  {d.sampleHref.startsWith("http") ? (
                    <a
                      href={d.sampleHref}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 pt-1 text-xs font-semibold text-white hover:underline"
                    >
                      {d.sampleLabel}
                      <ExternalLink className="h-3.5 w-3.5" />
                    </a>
                  ) : (
                    <Link href={d.sampleHref} className="inline-flex items-center gap-1.5 pt-1 text-xs font-semibold text-white hover:underline">
                      {d.sampleLabel}
                      <ArrowRight className="h-3.5 w-3.5" />
                    </Link>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Design Packages */}
        <div className="space-y-6">
          <h2 className="text-2xl sm:text-3xl font-bold text-ink">Transparent Online Design Fees</h2>
          <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
            {designOnlyPackages.map((dp) => (
              <div key={dp.name} className={`rounded-2xl border p-6 flex flex-col justify-between ${dp.featured ? "border-brass bg-surface shadow-md" : "border-line bg-surface"}`}>
                <div className="space-y-3">
                  <p className="text-xs font-semibold uppercase tracking-wider text-ink-muted">Turnaround: {dp.turnaround}</p>
                  <h3 className="text-lg font-bold text-ink">{dp.name}</h3>
                  <div className="pb-3 border-b border-line tabular-nums">
                    <span className="font-display text-3xl font-bold text-ink">{dp.price}</span>
                    <span className="block text-xs font-semibold text-brass-dark mt-0.5">{dp.minFee}</span>
                  </div>
                  <ul className="space-y-2 text-sm text-ink-secondary">
                    {dp.deliverables.map((item) => (
                      <li key={item} className="flex items-start gap-2">
                        <CheckCircle2 className="h-4 w-4 text-forest shrink-0 mt-0.5" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
                <QuoteTriggerButton
                  prefill={{ service: "Architectural Design", contextNote: `${dp.name} (${dp.price})` }}
                  className="mt-6 w-full rounded-xl bg-charcoal py-3 text-xs font-semibold text-white hover:bg-brass transition-colors"
                >
                  Select {dp.name}
                </QuoteTriggerButton>
              </div>
            ))}
          </div>
        </div>

        <div className="space-y-6">
          <h2 className="text-2xl sm:text-3xl font-bold text-ink">How our design process works</h2>
          <ol className="space-y-4">
            {designProcess.map((item) => (
              <li key={item.step} className="grid overflow-hidden rounded-2xl border border-line bg-charcoal text-white shadow-sm sm:grid-cols-[minmax(0,0.8fr)_minmax(0,1.6fr)]">
                <div
                  role="img"
                  aria-label={item.title}
                  style={{ backgroundImage: `url("${item.image}")` }}
                  className="min-h-48 bg-cover bg-center sm:min-h-full"
                />
                <div className="flex flex-col justify-center p-5">
                  <span className="inline-flex h-9 w-9 items-center justify-center rounded-full bg-white/15 text-xs font-bold text-white">
                    {item.step}
                  </span>
                  <h3 className="mt-3 text-base font-bold text-white">{item.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-white/90">{item.desc}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>

        <section className="grid grid-cols-1 gap-8 rounded-3xl border border-line bg-surface p-6 sm:p-8 lg:grid-cols-12 lg:items-center">
          <div className="space-y-3 lg:col-span-7">
            <p className="text-xs font-bold uppercase tracking-widest text-brass-dark">Global Design Reach</p>
            <h2 className="text-2xl font-bold text-ink sm:text-3xl">Design support wherever you are</h2>
            <p className="max-w-2xl text-sm leading-relaxed text-ink-secondary">
              From Bhilai, our online design studio supports residential, commercial, and farmhouse projects across India and for NRI clients worldwide. Share your plot details and requirements remotely, then review and refine the drawings with our team.
            </p>
          </div>
          <div className="space-y-4 rounded-2xl bg-charcoal p-5 text-white sm:p-6 lg:col-span-5">
            <h3 className="text-lg font-bold">Talk to our design team</h3>
            <p className="text-sm leading-relaxed text-white/75">Tell us about your plot and the drawings you need.</p>
            <div className="flex flex-wrap gap-3">
              <a href="tel:+919098119556" className="inline-flex items-center gap-2 rounded-xl border border-white/20 px-4 py-2.5 text-sm font-semibold hover:bg-white/10">
                <Phone className="h-4 w-4" />
                Call now
              </a>
              <a
                href={getWhatsAppUrl("Hi RSDC Buildcon, I would like to discuss an architectural design project.")}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-xl border border-white/20 px-4 py-2.5 text-sm font-semibold hover:bg-white/10"
              >
                <MessageCircle className="h-4 w-4" />
                Chat on WhatsApp
              </a>
            </div>
            <QuoteTriggerButton
              prefill={{ service: "Architectural Design" }}
              className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-brass px-4 py-3 text-sm font-semibold text-white hover:bg-brass-dark"
            >
              Request a design consultation
              <ArrowRight className="h-4 w-4" />
            </QuoteTriggerButton>
          </div>
        </section>
      </section>
    </div>
  );
}
