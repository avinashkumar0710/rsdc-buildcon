import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, Compass, Layers, BedDouble, Bath, Car, CheckCircle2, MessageCircle } from "lucide-react";
import { housePlans } from "@/data/housePlans";
import { getWhatsAppUrl } from "@/data/siteConfig";
import { QuoteTriggerButton } from "@/components/QuoteHelpers";

export function generateStaticParams() {
  return housePlans.map((plan) => ({ slug: plan.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const plan = housePlans.find((p) => p.slug === slug);
  if (!plan) return { title: "House Plan Not Found" };
  return {
    title: `${plan.code}: ${plan.title}`,
    description: `${plan.summary} Plot: ${plan.widthFt}×${plan.depthFt} ft (${plan.plotAreaSqft} sq.ft.), ${plan.facing} Facing, ${plan.bhk} BHK ${plan.floors}.`,
    alternates: { canonical: `/house-plans/${plan.slug}` },
  };
}

export default async function HousePlanDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const plan = housePlans.find((p) => p.slug === slug);
  if (!plan) notFound();

  const related = housePlans
    .filter((p) => p.slug !== plan.slug && p.facing === plan.facing)
    .slice(0, 3);

  return (
    <div className="bg-canvas pb-20">
      <div className="border-b border-line bg-surface">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-4 flex items-center gap-2 text-xs text-ink-muted">
          <Link href="/" className="hover:text-ink">Home</Link>
          <span>/</span>
          <Link href="/house-plans" className="hover:text-ink">House Plans</Link>
          <span>/</span>
          <span className="text-ink font-semibold">{plan.code}</span>
        </div>
      </div>

      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-10">
        <Link
          href="/house-plans"
          className="inline-flex items-center gap-1.5 text-xs font-semibold text-brass-dark hover:underline mb-6"
        >
          <ArrowLeft className="h-3.5 w-3.5" />
          Back to All House Plans
        </Link>

        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 items-start">
          {/* Left Visual & Room Breakdown */}
          <div className="lg:col-span-7 space-y-8">
            <div className="overflow-hidden rounded-2xl border border-line bg-charcoal aspect-[4/3] shadow-md">
              <img
                src={plan.image}
                alt={plan.title}
                className="h-full w-full object-cover"
              />
            </div>

            {/* Clean Architectural Plot Blueprint Schematic */}
            <div className="rounded-2xl border border-line bg-surface p-6 space-y-4">
              <div className="flex items-center justify-between">
                <h2 className="text-lg font-bold text-ink">Room-by-Room Floor Program</h2>
                <span className="rounded-md bg-brass-soft px-2.5 py-1 text-xs font-bold text-brass-dark tabular-nums">
                  {plan.widthFt}&apos; × {plan.depthFt}&apos; · {plan.facing} Facing
                </span>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {plan.rooms.map((floorGroup) => (
                  <div key={floorGroup.floor} className="rounded-xl bg-canvas border border-line p-4 space-y-2.5">
                    <h3 className="text-xs font-bold uppercase tracking-wider text-brass-dark">
                      {floorGroup.floor}
                    </h3>
                    <ul className="space-y-1.5 text-sm text-ink-secondary">
                      {floorGroup.items.map((room) => (
                        <li key={room} className="flex items-start gap-2">
                          <CheckCircle2 className="h-3.5 w-3.5 text-forest shrink-0 mt-1" />
                          <span>{room}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            </div>

            {/* Design Highlights */}
            <div className="rounded-2xl border border-line bg-surface p-6 space-y-3">
              <h2 className="text-lg font-bold text-ink">Architectural &amp; Vastu Highlights</h2>
              <ul className="space-y-2.5">
                {plan.highlights.map((h) => (
                  <li key={h} className="flex items-start gap-2.5 text-sm text-ink-secondary">
                    <CheckCircle2 className="h-4 w-4 text-forest shrink-0 mt-0.5" />
                    <span>{h}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Right Sticky Specs & Order Box */}
          <div className="lg:col-span-5 space-y-6 lg:sticky lg:top-24">
            <div className="rounded-2xl border border-line bg-surface p-6 sm:p-7 shadow-sm space-y-5">
              <div>
                <span className="inline-block rounded-md bg-charcoal px-2.5 py-1 text-xs font-bold text-white tabular-nums">
                  Plan Code: {plan.code}
                </span>
                <h1 className="font-display text-2xl sm:text-3xl font-bold text-ink mt-3">
                  {plan.title}
                </h1>
                <p className="text-sm text-ink-secondary mt-2 leading-relaxed">{plan.summary}</p>
              </div>

              <div className="grid grid-cols-2 gap-3 py-4 border-y border-line text-xs tabular-nums">
                <div className="rounded-xl bg-canvas p-3 border border-line">
                  <span className="text-ink-muted block">Plot Dimensions</span>
                  <strong className="text-sm text-ink">{plan.widthFt}&apos; × {plan.depthFt}&apos; ({plan.plotAreaSqft} sq.ft.)</strong>
                </div>
                <div className="rounded-xl bg-canvas p-3 border border-line">
                  <span className="text-ink-muted block">Total Built-Up</span>
                  <strong className="text-sm text-ink">{plan.builtUpSqft.toLocaleString("en-IN")} sq.ft.</strong>
                </div>
                <div className="flex items-center gap-2 rounded-xl bg-canvas p-3 border border-line">
                  <Compass className="h-4 w-4 text-brass" />
                  <span><strong>{plan.facing}</strong> Facing</span>
                </div>
                <div className="flex items-center gap-2 rounded-xl bg-canvas p-3 border border-line">
                  <Layers className="h-4 w-4 text-brass" />
                  <span><strong>{plan.floors}</strong> Floors</span>
                </div>
                <div className="flex items-center gap-2 rounded-xl bg-canvas p-3 border border-line">
                  <BedDouble className="h-4 w-4 text-brass" />
                  <span><strong>{plan.bhk} BHK</strong> · {plan.bathrooms} Baths</span>
                </div>
                <div className="flex items-center gap-2 rounded-xl bg-canvas p-3 border border-line">
                  <Car className="h-4 w-4 text-brass" />
                  <span>{plan.parking}</span>
                </div>
              </div>

              <div className="space-y-1 tabular-nums">
                <div className="flex items-baseline justify-between">
                  <span className="text-xs text-ink-muted">Custom 2D Vastu Plan Fee (₹2/sqft)</span>
                  <span className="font-display text-2xl font-bold text-ink">
                    ₹{plan.estimatedDesignFee.toLocaleString("en-IN")}
                  </span>
                </div>
                <div className="flex items-baseline justify-between text-xs text-ink-muted">
                  <span>Est. Turnkey Build Range (Bhilai/Raipur)</span>
                  <span className="font-semibold text-brass-dark">{plan.estimatedBuildRange}</span>
                </div>
              </div>

              <div className="flex flex-col gap-2.5 pt-2">
                <QuoteTriggerButton
                  prefill={{
                    service: "Architectural Design",
                    plotSize: `${plan.widthFt}×${plan.depthFt} ft (${plan.facing} Facing)`,
                    contextNote: `Customize House Plan ${plan.code} — ${plan.title}`,
                  }}
                  className="w-full rounded-xl bg-brass py-3.5 text-sm font-semibold text-white hover:bg-brass-dark transition-colors"
                >
                  Customize This Plan for My Plot
                </QuoteTriggerButton>
                <a
                  href={getWhatsAppUrl(`Hi RSDC Buildcon, I am interested in House Plan ${plan.code} (${plan.title}). Please share sample drawings & customization timeline.`)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full inline-flex items-center justify-center gap-2 rounded-xl bg-forest py-3 text-sm font-semibold text-white hover:opacity-95"
                >
                  <MessageCircle className="h-4 w-4" />
                  Enquire on WhatsApp
                </a>
                <Link
                  href="/cost-calculator"
                  className="w-full text-center rounded-xl border border-line-strong py-2.5 text-xs font-semibold text-ink hover:bg-canvas"
                >
                  Calculate Exact Build Cost for {plan.builtUpSqft.toLocaleString("en-IN")} sq.ft. →
                </Link>
              </div>
            </div>
          </div>
        </div>

        {/* Related Same-Facing Plans */}
        {related.length > 0 && (
          <div className="mt-16 pt-12 border-t border-line space-y-6">
            <h2 className="text-2xl font-bold text-ink">More {plan.facing}-Facing Vastu Plans</h2>
            <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
              {related.map((rp) => (
                <Link
                  key={rp.slug}
                  href={`/house-plans/${rp.slug}`}
                  className="rounded-2xl border border-line bg-surface p-5 hover:border-brass transition-colors space-y-2"
                >
                  <span className="text-xs font-bold text-brass-dark">{rp.code} · {rp.widthFt}&apos;×{rp.depthFt}&apos;</span>
                  <h3 className="text-base font-bold text-ink">{rp.title}</h3>
                  <p className="text-xs text-ink-muted flex items-center gap-3">
                    <span>{rp.bhk} BHK</span>
                    <span>·</span>
                    <span>{rp.floors}</span>
                    <span>·</span>
                    <span className="inline-flex items-center gap-1"><Bath className="h-3 w-3" /> {rp.bathrooms}</span>
                  </p>
                </Link>
              ))}
            </div>
          </div>
        )}
      </section>
    </div>
  );
}
