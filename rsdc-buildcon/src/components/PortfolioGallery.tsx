"use client";

import React, { useState, useMemo } from "react";
import Link from "next/link";
import { MapPin, ArrowUpRight, ChevronDown, ChevronUp, CheckCircle2 } from "lucide-react";
import { projects, ProjectCategory, ONGOING_STAGES } from "@/data/projects";
import { processPhases, faqs } from "@/data/content";

const CATEGORY_TABS: { id: "all" | ProjectCategory; label: string }[] = [
  { id: "all", label: "All Projects" },
  { id: "residential", label: "Residential Design" },
  { id: "completed-turnkey", label: "Completed Projects" },
  { id: "ongoing", label: "Ongoing Sites" },
  { id: "interior", label: "Interiors" },
  { id: "commercial", label: "Commercial" },
  { id: "farm-house", label: "Farm House" },
];

const RESIDENTIAL_DESIGN_SHOWCASE = [
  {
    title: "Contemporary Duplex Concept",
    subtitle: "3D front elevation",
    description:
      "A modern two-storey home with clean lines, warm timber accents, and an open balcony.",
    image: "/images/proposed-3d-duplex.jpg",
    alt: "Architectural rendering of a contemporary two-storey duplex with timber accents and a balcony",
  },
  {
    title: "Modern Villa at Dusk",
    subtitle: "Residential architecture",
    description:
      "A layered facade with warm architectural lighting, generous glazing, and a landscaped driveway.",
    image: "/images/hero-villa.jpg",
    alt: "Modern two-storey villa with illuminated balconies and a landscaped driveway at dusk",
  },
  ...projects
    .filter((project) => project.category === "completed-turnkey")
    .map((project) => ({
      title: project.title,
      subtitle: project.location,
      description: project.summary,
      image: project.actualPhoto ?? project.proposedRender ?? project.image,
      alt: `${project.title} in ${project.location}`,
    })),
];

export function PortfolioGallery({
  initialCategory = "all",
  limit,
}: {
  initialCategory?: string;
  limit?: number;
}) {
  const validInitial = CATEGORY_TABS.some((t) => t.id === initialCategory)
    ? (initialCategory as "all" | ProjectCategory)
    : "all";

  const [activeTab, setActiveTab] = useState<"all" | ProjectCategory>(validInitial);

  const items = useMemo(() => {
    const filtered =
      activeTab === "all"
        ? projects
        : activeTab === "residential"
        ? projects.filter((p) => p.category === "completed-turnkey" || p.category === "ongoing")
        : projects.filter((p) => p.category === activeTab);
    return limit ? filtered.slice(0, limit) : filtered;
  }, [activeTab, limit]);

  const projectSections = useMemo(() => {
    if (activeTab === "all" || activeTab === "residential") {
      return [
        {
          title: "Completed Projects",
          projects: items.filter((project) => project.category === "completed-turnkey"),
        },
        {
          title: "Under Construction Projects",
          projects: items.filter((project) => project.category === "ongoing"),
        },
        {
          title: "Other Portfolio Projects",
          projects: items.filter(
            (project) =>
              project.category !== "completed-turnkey" && project.category !== "ongoing",
          ),
        },
      ].filter((section) => section.projects.length > 0);
    }

    if (activeTab === "completed-turnkey") {
      return [{ title: "Completed Projects", projects: items }];
    }

    if (activeTab === "ongoing") {
      return [{ title: "Under Construction Projects", projects: items }];
    }

    return [{ title: null, projects: items }];
  }, [activeTab, items]);

  return (
    <div className="space-y-8">
      {/* Category Filter Strip */}
      <div className="flex flex-wrap items-center gap-2">
        {CATEGORY_TABS.map((tab) => (
          <button
            key={tab.id}
            type="button"
            onClick={() => setActiveTab(tab.id)}
            className={`rounded-xl px-4 py-2 text-xs font-semibold transition-colors ${
              activeTab === tab.id
                ? "bg-charcoal text-white"
                : "bg-surface text-ink-secondary border border-line hover:border-brass"
            }`}
          >
            {tab.label}
          </button>
        ))}
      </div>

      {activeTab === "residential" && (
        <section aria-labelledby="residential-designs-title" className="space-y-6">
          <div className="max-w-2xl space-y-2">
            <p className="text-xs font-bold uppercase tracking-widest text-brass-dark">
              RSDC Buildcon · Residential
            </p>
            <h2
              id="residential-designs-title"
              className="font-display text-2xl font-bold text-ink sm:text-3xl"
            >
              Our Designs Gallery
            </h2>
            <p className="text-sm leading-relaxed text-ink-secondary">
              Browse contemporary house elevations, architectural concepts, and completed
              homes from our residential portfolio.
            </p>
          </div>

          <div className="columns-1 gap-5 sm:columns-2 xl:columns-3">
            {RESIDENTIAL_DESIGN_SHOWCASE.map((design) => (
              <figure
                key={`${design.title}-${design.image}`}
                className="group mb-5 break-inside-avoid overflow-hidden rounded-2xl border border-line bg-surface shadow-xs transition-shadow hover:shadow-md"
              >
                <img
                  src={design.image}
                  alt={design.alt}
                  loading="lazy"
                  decoding="async"
                  className="block h-auto w-full transition-transform duration-500 group-hover:scale-[1.02]"
                />
                <figcaption className="space-y-1 px-4 py-4">
                  <p className="text-[11px] font-semibold uppercase tracking-wider text-brass-dark">
                    {design.subtitle}
                  </p>
                  <h3 className="text-sm font-bold text-ink">{design.title}</h3>
                  <p className="text-xs leading-relaxed text-ink-secondary">
                    {design.description}
                  </p>
                </figcaption>
              </figure>
            ))}
          </div>

        </section>
      )}

      {projectSections.map((section) => (
        <section key={section.title ?? "other-projects"} className="space-y-6">
          {section.title && (
            <div className="flex items-center justify-between gap-4 border-b border-line pb-3">
              <h2 className="font-display text-2xl font-bold text-ink sm:text-3xl">
                {section.title}
              </h2>
              <span className="shrink-0 text-xs font-semibold text-ink-muted">
                {section.projects.length}{" "}
                {section.projects.length === 1 ? "project" : "projects"}
              </span>
            </div>
          )}

          <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
            {section.projects.map((project) => (
              <Link
                key={project.slug}
                href={`/projects/${project.slug}`}
                className="group flex flex-col rounded-2xl border border-line bg-surface overflow-hidden shadow-xs hover:shadow-md transition-all"
              >
                <div className="relative aspect-[4/3] overflow-hidden bg-charcoal">
                  <img
                    src={project.image}
                    alt={`${project.title} in ${project.location}`}
                    className="h-full w-full object-cover group-hover:scale-103 transition-transform duration-500"
                  />
                  <div className="absolute top-3 left-3 flex items-center gap-2">
                    <span
                      className={`rounded-md px-2.5 py-1 text-[11px] font-semibold text-white backdrop-blur-xs ${
                        project.status === "Completed"
                          ? "bg-forest/90"
                          : project.status === "Ongoing"
                            ? "bg-brass/95"
                            : "bg-charcoal/85"
                      }`}
                    >
                      {project.categoryLabel}
                    </span>
                  </div>
                  {project.proposedRender && project.actualPhoto && (
                    <span className="absolute bottom-3 left-3 rounded-md bg-charcoal/85 backdrop-blur-xs px-2.5 py-1 text-[11px] font-semibold text-white">
                      3D vs. Actual Available
                    </span>
                  )}
                </div>

                <div className="p-5 flex-1 flex flex-col">
                  <div className="flex items-center justify-between text-xs text-ink-muted mb-1">
                    <span className="inline-flex items-center gap-1">
                      <MapPin className="h-3.5 w-3.5 text-brass" />
                      {project.location}
                    </span>
                    {project.completionYear && (
                      <span className="tabular-nums">{project.completionYear}</span>
                    )}
                  </div>

                  <h3 className="text-base font-bold text-ink group-hover:text-brass-dark transition-colors flex items-start justify-between gap-2">
                    <span>{project.title}</span>
                    <ArrowUpRight className="h-4 w-4 text-ink-muted group-hover:text-brass shrink-0 mt-0.5" />
                  </h3>

                  <p className="text-xs text-ink-secondary mt-2 line-clamp-2 flex-1">
                    {project.summary}
                  </p>

                  {project.status === "Ongoing" && project.ongoingStage && (
                    <div className="mt-4 rounded-xl bg-canvas border border-line p-3 space-y-2">
                      <div className="flex items-center justify-between text-[11px]">
                        <span className="font-bold text-brass-dark">
                          Stage {project.ongoingStage}/5: {project.ongoingStageLabel}
                        </span>
                        <span className="text-ink-muted">{project.expectedHandover}</span>
                      </div>
                      <div className="grid grid-cols-5 gap-1">
                        {ONGOING_STAGES.map((stageName, idx) => (
                          <div
                            key={stageName}
                            title={stageName}
                            className={`h-1.5 rounded-full ${
                              idx < (project.ongoingStage || 0) ? "bg-brass" : "bg-line"
                            }`}
                          />
                        ))}
                      </div>
                    </div>
                  )}

                  {(project.plotSize || project.builtUpArea) && (
                    <div className="mt-4 pt-3 border-t border-line flex items-center justify-between text-xs text-ink-muted tabular-nums">
                      {project.plotSize && <span>{project.plotSize.split("(")[0].trim()}</span>}
                      {project.builtUpArea && (
                        <span className="font-semibold text-ink">{project.builtUpArea}</span>
                      )}
                    </div>
                  )}
                </div>
              </Link>
            ))}
          </div>
        </section>
      ))}
    </div>
  );
}

export function ProcessTimeline() {
  const [activeIndex, setActiveIndex] = useState(0);
  const current = processPhases[activeIndex];

  return (
    <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
      {/* Phase Selector */}
      <div className="lg:col-span-5 space-y-2">
        {processPhases.map((phase, idx) => {
          const active = idx === activeIndex;
          return (
            <button
              key={phase.step}
              type="button"
              onClick={() => setActiveIndex(idx)}
              className={`w-full flex items-center gap-4 rounded-xl border p-4 text-left transition-all ${
                active
                  ? "border-brass bg-surface shadow-sm"
                  : "border-line bg-canvas/70 hover:bg-surface"
              }`}
            >
              <span
                className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-lg font-display text-sm font-bold tabular-nums ${
                  active ? "bg-brass text-white" : "bg-subtle text-ink-muted"
                }`}
              >
                {phase.step}
              </span>
              <div className="min-w-0">
                <p className="text-sm font-bold text-ink truncate">{phase.title}</p>
                <p className="text-xs text-ink-muted">{phase.duration}</p>
              </div>
            </button>
          );
        })}
      </div>

      {/* Phase Detail Card */}
      <div className="lg:col-span-7 rounded-2xl border border-line bg-surface p-6 sm:p-8 shadow-xs flex flex-col justify-between">
        <div className="space-y-4">
          <div className="flex items-center justify-between border-b border-line pb-4">
            <div>
              <span className="text-xs font-bold uppercase tracking-widest text-brass">
                Phase {current.step} · {current.duration}
              </span>
              <h3 className="text-2xl font-bold text-ink mt-1">{current.title}</h3>
            </div>
          </div>

          <p className="text-sm sm:text-base text-ink-secondary leading-relaxed">
            {current.summary}
          </p>

          <div className="pt-2 space-y-2.5">
            <p className="text-xs font-semibold uppercase tracking-wider text-ink-muted">
              Quality Checks & Deliverables at This Stage
            </p>
            <ul className="space-y-2.5">
              {current.deliverables.map((item) => (
                <li key={item} className="flex items-start gap-2.5 text-sm text-ink">
                  <CheckCircle2 className="h-4 w-4 text-forest shrink-0 mt-0.5" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-8 pt-4 border-t border-line flex items-center justify-between text-xs text-ink-muted">
          <span>Every construction stage signed off by an engineer before billing.</span>
          <span className="font-semibold text-brass-dark tabular-nums">
            {activeIndex + 1} / {processPhases.length}
          </span>
        </div>
      </div>
    </div>
  );
}

export function FaqAccordion() {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  return (
    <div className="divide-y divide-line rounded-2xl border border-line bg-surface overflow-hidden">
      {faqs.map((faq, idx) => {
        const open = openIndex === idx;
        return (
          <div key={faq.question}>
            <button
              type="button"
              onClick={() => setOpenIndex(open ? null : idx)}
              className="w-full flex items-center justify-between gap-4 px-6 py-5 text-left hover:bg-canvas/60 transition-colors"
            >
              <span className="text-sm sm:text-base font-bold text-ink">{faq.question}</span>
              {open ? (
                <ChevronUp className="h-4 w-4 text-brass shrink-0" />
              ) : (
                <ChevronDown className="h-4 w-4 text-ink-muted shrink-0" />
              )}
            </button>
            {open && (
              <div className="px-6 pb-5 text-sm text-ink-secondary leading-relaxed">
                {faq.answer}
              </div>
            )}
          </div>
        );
      })}
    </div>
  );
}
