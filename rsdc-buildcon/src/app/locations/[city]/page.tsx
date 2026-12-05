import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { MapPin, Phone, CheckCircle2, ExternalLink, ArrowRight } from "lucide-react";
import { officeLocations, getWhatsAppUrl } from "@/data/siteConfig";
import { projects } from "@/data/projects";
import { PackageComparisonMatrix } from "@/components/PackageComparisonMatrix";
import { InlineQuoteForm } from "@/components/QuoteHelpers";

export function generateStaticParams() {
  return officeLocations.map((loc) => ({ city: loc.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ city: string }>;
}): Promise<Metadata> {
  const { city } = await params;
  const loc = officeLocations.find((l) => l.slug === city);
  if (!loc) return { title: "Location Not Found" };
  return {
    title: `Architect & House Construction Company in ${loc.city}, ${loc.state}`,
    description: `${loc.localSummary} Call ${loc.phone} for Vastu house plans, 3D elevations, interiors, and turnkey construction in ${loc.city}.`,
    alternates: { canonical: `/locations/${loc.slug}` },
  };
}

export default async function CityLocationPage({
  params,
}: {
  params: Promise<{ city: string }>;
}) {
  const { city } = await params;
  const loc = officeLocations.find((l) => l.slug === city);
  if (!loc) notFound();

  const localProjects = projects.filter((p) => p.citySlug === loc.slug);

  return (
    <div className="bg-canvas pb-20">
      <section className="bg-charcoal text-white py-16 border-b border-white/10">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-4">
          <p className="text-xs font-bold uppercase tracking-widest text-brass">
            {loc.role} · {loc.city}, {loc.state}
          </p>
          <h1 className="font-display text-3xl sm:text-5xl font-bold text-white max-w-3xl">
            Architectural Design &amp; Home Construction in {loc.city}
          </h1>
          <p className="text-sm sm:text-base text-white/80 max-w-2xl leading-relaxed">
            {loc.localSummary}
          </p>

          <div className="flex flex-wrap items-center gap-3 pt-3">
            <a
              href={loc.phoneHref}
              className="inline-flex items-center gap-2 rounded-xl bg-brass px-5 py-3 text-sm font-semibold text-white hover:bg-brass-dark tabular-nums"
            >
              <Phone className="h-4 w-4" />
              Call {loc.city} Desk: {loc.phone}
            </a>
            <a
              href={loc.mapQuery}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-xl border border-white/25 px-5 py-3 text-sm font-semibold text-white hover:bg-white/10"
            >
              <MapPin className="h-4 w-4 text-brass" />
              Open Verified {loc.city} Map
              <ExternalLink className="h-3.5 w-3.5" />
            </a>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-14 space-y-14">
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
          <div className="lg:col-span-7 rounded-2xl border border-line bg-surface p-6 sm:p-8 space-y-5">
            <h2 className="text-2xl font-bold text-ink">Local Expertise in {loc.city}</h2>
            <p className="text-sm text-ink-secondary leading-relaxed">
              <strong>Office / Coordination Point:</strong> {loc.address}
            </p>
            <p className="text-sm text-ink-secondary">
              <strong>Active Service Neighborhoods:</strong> {loc.serviceRadius}
            </p>
            <ul className="space-y-2.5 pt-2">
              {loc.highlights.map((h) => (
                <li key={h} className="flex items-start gap-2.5 text-sm text-ink">
                  <CheckCircle2 className="h-4 w-4 text-forest shrink-0 mt-0.5" />
                  <span>{h}</span>
                </li>
              ))}
            </ul>
            <div className="flex flex-wrap gap-2 pt-3 border-t border-line">
              {loc.popularAreas.map((area) => (
                <span
                  key={area}
                  className="rounded-lg bg-canvas border border-line px-3 py-1 text-xs font-medium text-ink-secondary"
                >
                  {area}
                </span>
              ))}
            </div>
          </div>

          <div className="lg:col-span-5">
            <InlineQuoteForm defaultCity={loc.city} />
          </div>
        </div>

        {localProjects.length > 0 && (
          <div className="space-y-6">
            <div className="flex items-end justify-between">
              <h2 className="text-2xl font-bold text-ink">Featured Work in {loc.city}</h2>
              <Link href="/projects" className="text-xs font-semibold text-brass-dark hover:underline inline-flex items-center gap-1">
                All Projects <ArrowRight className="h-3.5 w-3.5" />
              </Link>
            </div>
            <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
              {localProjects.map((p) => (
                <Link
                  key={p.slug}
                  href={`/projects/${p.slug}`}
                  className="rounded-2xl border border-line bg-surface overflow-hidden hover:border-brass transition-colors"
                >
                  <div className="aspect-[4/3] bg-charcoal">
                    <img src={p.image} alt={p.title} className="h-full w-full object-cover" />
                  </div>
                  <div className="p-4">
                    <span className="text-xs font-semibold text-brass-dark">{p.categoryLabel}</span>
                    <h3 className="text-sm font-bold text-ink mt-1">{p.title}</h3>
                    <p className="text-xs text-ink-muted mt-0.5">{p.location}</p>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        )}

        <div className="space-y-6">
          <h2 className="text-2xl font-bold text-ink">Construction &amp; Design Packages</h2>
          <PackageComparisonMatrix compact />
          <div className="text-center pt-2">
            <a
              href={getWhatsAppUrl(`Hi RSDC Buildcon, I am planning a project in ${loc.city} and would like a free consultation.`)}
              target="_blank"
              rel="noopener noreferrer"
              className="text-xs font-semibold text-forest hover:underline"
            >
              Chat with our {loc.city} team directly on WhatsApp →
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}
