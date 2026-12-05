import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, MapPin, CheckCircle2, Calendar, Ruler, Layers, Building2 } from "lucide-react";
import { projects, ONGOING_STAGES } from "@/data/projects";
import { BeforeAfterSlider } from "@/components/BeforeAfterSlider";
import { QuoteTriggerButton } from "@/components/QuoteHelpers";

export function generateStaticParams() {
  return projects.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const project = projects.find((p) => p.slug === slug);
  if (!project) return { title: "Project Not Found" };
  return {
    title: `${project.title} — ${project.location}`,
    description: project.summary,
    alternates: { canonical: `/projects/${project.slug}` },
  };
}

export default async function ProjectDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const project = projects.find((p) => p.slug === slug);
  if (!project) notFound();

  const related = projects.filter((p) => p.slug !== project.slug).slice(0, 3);

  return (
    <div className="bg-canvas pb-20">
      {/* Accurate Breadcrumbs */}
      <div className="border-b border-line bg-surface">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-4 flex items-center gap-2 text-xs text-ink-muted">
          <Link href="/" className="hover:text-ink">Home</Link>
          <span>/</span>
          <Link href="/projects" className="hover:text-ink">Projects</Link>
          <span>/</span>
          <span className="text-ink font-semibold">{project.title}</span>
        </div>
      </div>

      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-10 space-y-10">
        <div>
          <Link
            href="/projects"
            className="inline-flex items-center gap-1.5 text-xs font-semibold text-brass-dark hover:underline mb-4"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            Back to Portfolio
          </Link>

          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4">
            <div>
              <span className="inline-block rounded-md bg-brass-soft px-3 py-1 text-xs font-bold text-brass-dark">
                {project.categoryLabel} · {project.status}
              </span>
              <h1 className="font-display text-3xl sm:text-4xl font-bold text-ink mt-2.5">
                {project.title}
              </h1>
              <p className="text-sm text-ink-muted flex items-center gap-1.5 mt-1.5">
                <MapPin className="h-4 w-4 text-brass" />
                {project.location}
              </p>
            </div>

            <QuoteTriggerButton
              prefill={{
                service: "Turnkey Construction",
                city: project.location.split(",").pop()?.trim() || "Bhilai",
                plotSize: project.plotSize,
                contextNote: project.builtUpArea
                  ? `Build similar to ${project.title} (${project.builtUpArea})`
                  : `Build similar to ${project.title}`,
              }}
              className="rounded-xl bg-brass px-6 py-3 text-sm font-semibold text-white hover:bg-brass-dark transition-colors self-start lg:self-auto"
            >
              Build a Similar Home
            </QuoteTriggerButton>
          </div>
        </div>

        {/* Spec Summary Strip */}
        {(project.plotSize || project.builtUpArea || project.floors || project.completionYear) && (
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
            {project.plotSize && (
              <div className="rounded-2xl border border-line bg-surface p-4">
                <span className="flex items-center gap-1.5 text-xs text-ink-muted">
                  <Ruler className="h-3.5 w-3.5 text-brass" /> Plot Size
                </span>
                <p className="text-sm font-bold text-ink mt-1 tabular-nums">{project.plotSize}</p>
              </div>
            )}
            {project.builtUpArea && (
              <div className="rounded-2xl border border-line bg-surface p-4">
                <span className="flex items-center gap-1.5 text-xs text-ink-muted">
                  <Building2 className="h-3.5 w-3.5 text-brass" /> Built-Up Area
                </span>
                <p className="text-sm font-bold text-ink mt-1 tabular-nums">{project.builtUpArea}</p>
              </div>
            )}
            {project.floors && (
              <div className="rounded-2xl border border-line bg-surface p-4">
                <span className="flex items-center gap-1.5 text-xs text-ink-muted">
                  <Layers className="h-3.5 w-3.5 text-brass" /> Configuration
                </span>
                <p className="text-sm font-bold text-ink mt-1">{project.floors}</p>
              </div>
            )}
            {project.completionYear && (
              <div className="rounded-2xl border border-line bg-surface p-4">
                <span className="flex items-center gap-1.5 text-xs text-ink-muted">
                  <Calendar className="h-3.5 w-3.5 text-brass" /> Completion
                </span>
                <p className="text-sm font-bold text-ink mt-1 tabular-nums">
                  {project.completionYear}{project.duration ? ` · ${project.duration}` : ""}
                </p>
              </div>
            )}
          </div>
        )}

        {/* Main Visual: 3D vs Actual Slider if available, else High-Res Photo */}
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 items-start">
          <div className="lg:col-span-7 space-y-6">
            {project.proposedRender && project.actualPhoto ? (
              <BeforeAfterSlider
                beforeImage={project.proposedRender}
                afterImage={project.actualPhoto}
                altTitle={project.title}
              />
            ) : (
              <div className="overflow-hidden rounded-2xl border border-line bg-charcoal aspect-[4/3] shadow-md">
                <img
                  src={project.image}
                  alt={`${project.title} in ${project.location}`}
                  className="h-full w-full object-cover"
                />
              </div>
            )}

            {/* Ongoing Site Stage Tracker */}
            {project.status === "Ongoing" && project.ongoingStage && (
              <div className="rounded-2xl border border-line bg-surface p-6 space-y-4">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-xs font-bold uppercase tracking-wider text-brass-dark">
                      Live Site Progress
                    </p>
                    <h2 className="text-lg font-bold text-ink mt-0.5">
                      Stage {project.ongoingStage} of 5: {project.ongoingStageLabel}
                    </h2>
                  </div>
                  <span className="rounded-lg bg-canvas border border-line px-3 py-1 text-xs font-semibold text-ink-muted">
                    Est. Handover: {project.expectedHandover}
                  </span>
                </div>
                <div className="grid grid-cols-5 gap-2">
                  {ONGOING_STAGES.map((stageName, i) => {
                    const done = i < (project.ongoingStage || 0);
                    return (
                      <div key={stageName} className="space-y-1.5">
                        <div className={`h-2 rounded-full ${done ? "bg-brass" : "bg-line"}`} />
                        <p className={`text-[11px] font-medium ${done ? "text-ink" : "text-ink-muted"}`}>
                          {stageName}
                        </p>
                      </div>
                    );
                  })}
                </div>
              </div>
            )}
          </div>

          <div className="lg:col-span-5 space-y-6">
            <div className="rounded-2xl border border-line bg-surface p-6 space-y-4">
              <h2 className="text-lg font-bold text-ink">Project Overview</h2>
              <p className="text-sm text-ink-secondary leading-relaxed">{project.summary}</p>
              {project.packageTier && (
                <div className="rounded-xl bg-brass-soft/60 border border-brass/25 px-4 py-3 text-xs text-ink">
                  <strong className="text-brass-dark">Package Executed:</strong> {project.packageTier}
                </div>
              )}
            </div>

            {project.highlights.length > 0 && (
              <div className="rounded-2xl border border-line bg-surface p-6 space-y-3">
                <h2 className="text-lg font-bold text-ink">Execution &amp; Design Highlights</h2>
                <ul className="space-y-2.5">
                  {project.highlights.map((h) => (
                    <li key={h} className="flex items-start gap-2.5 text-sm text-ink-secondary">
                      <CheckCircle2 className="h-4 w-4 text-forest shrink-0 mt-0.5" />
                      <span>{h}</span>
                    </li>
                  ))}
                </ul>
              </div>
            )}

            {project.clientQuote && (
              <div className="rounded-2xl bg-charcoal text-white p-6 space-y-3">
                <p className="text-xs font-bold uppercase tracking-widest text-brass">
                  Homeowner Feedback
                </p>
                <p className="text-sm text-white/90 leading-relaxed italic">
                  &ldquo;{project.clientQuote.text}&rdquo;
                </p>
                <p className="text-xs font-semibold text-white/65">
                  — {project.clientQuote.author}
                </p>
              </div>
            )}
          </div>
        </div>

        {/* Related Projects */}
        <div className="pt-10 border-t border-line space-y-5">
          <h2 className="text-2xl font-bold text-ink">More RSDC Buildcon Projects</h2>
          <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
            {related.map((rp) => (
              <Link
                key={rp.slug}
                href={`/projects/${rp.slug}`}
                className="rounded-2xl border border-line bg-surface overflow-hidden hover:border-brass transition-colors"
              >
                <div className="aspect-[4/3] bg-charcoal overflow-hidden">
                  <img src={rp.image} alt={rp.title} className="h-full w-full object-cover" />
                </div>
                <div className="p-4">
                  <p className="text-xs text-brass-dark font-semibold">{rp.categoryLabel}</p>
                  <h3 className="text-sm font-bold text-ink mt-1">{rp.title}</h3>
                  <p className="text-xs text-ink-muted mt-0.5">{rp.location}</p>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
