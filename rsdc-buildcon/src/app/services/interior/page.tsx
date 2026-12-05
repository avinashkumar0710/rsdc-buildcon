import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { CheckCircle2, ArrowRight } from "lucide-react";
import { QuoteTriggerButton } from "@/components/QuoteHelpers";
import { InteriorClientCarousel } from "@/components/InteriorClientCarousel";

export const metadata: Metadata = {
  title: "Interior Design & Turnkey Interiors in Bhilai, Durg & Raipur",
  description:
    "Interior design for homes and commercial spaces in Bhilai, Durg & Raipur. Choose turnkey execution, design services, or supervision, with 3D previews and transparent estimates.",
  alternates: { canonical: "/services/interior" },
};

const interiorScope = [
  { name: "Living & Dining Spaces", desc: "Fluted warm oak paneling, marble/stone TV feature walls, custom crockery consoles, and balanced family seating." },
  { name: "Ergonomic Modular Kitchens", desc: "BWP marine plywood, HDHMR shutters, Hettich/Hafele soft-close hardware, quartz countertops, and tall pantry pull-outs." },
  { name: "Master & Kids Bedroom Suites", desc: "Floor-to-ceiling wardrobes, upholstered acoustic headboards, study desks, and integrated dressing bays." },
  { name: "False Ceiling & Layered Lighting", desc: "Saint-Gobain gypsum ceilings with warm concealed cove strips, recessed architectural spots, and brushed brass pendants." },
  { name: "Vastu Puja Room Woodwork", desc: "Dedicated mandir panels with CNC jaali detailing, backlit onyx/corian backdrops, and concealed storage drawers." },
  { name: "3D Visualization Before Carpentry", desc: "Approve photorealistic room-by-room 3D views and laminate/fabric mood boards before workshop fabrication begins." },
];

const steps = [
  { num: "01", title: "Planning & Design", desc: "We understand your vision, prepare 3D designs or reference images, and provide a detailed cost estimate." },
  { num: "02", title: "Agreement", desc: "Once the design and scope are approved, we finalize the costs and document the agreed work in a contract." },
  { num: "03", title: "Execution", desc: "We coordinate flooring, wiring, painting, and furniture with quality materials and careful site supervision." },
];

const clientProjects = [
  {
    name: "Mr. Tejpal",
    location: "Raipur",
    href: "https://www.rsdcbuildcon.com/construction/projects/tejpal",
    image:
      "https://lh7-us.googleusercontent.com/sitesv-images-rt/APXyLQfQBBExhuNTzM6v4lhc2bzcjVuXtFZMjUDOdAGOTW-hO24OP4z5gvGkWUS8-clLah5f8mhPX5hpiT26bHxO6qspv4BNupIJhx-JzrQDiGQPT0i6KEgQriomaeyfyfq6d3pZYWVQIP5YZn8C9HOnYswJIZEyQUQKmk8b3H0x3sduzTGfSa-3NoZjY4C5a8QRIna2ulcnPOnNPivyPuLQmqOAcwN-KFfwi1IdOHuPgPY=w1280",
    feedback: "A thoughtfully planned home, quality workmanship, and a smooth experience from start to finish.",
    feedbackStatus: "AI draft - confirm with owner",
  },
  {
    name: "Mr. Prashan Podder",
    location: "Bhilai",
    href: "https://www.rsdcbuildcon.com/construction/projects/prashant-poddar",
    image:
      "https://lh7-us.googleusercontent.com/sitesv-images-rt/APXyLQcSmX3dkqoV2phG6nnbbWG2F74r8JE2ymP-jn5QRuXhOQig44TPtn2DQPxlx-2-rq5TPNSWnwrIIGxabcoxSIAUrPTglBg8aAz_CWljgHGrJYm5W1KIUIkuBDrDSOdBUOj_aRfxqmQLRhZWzg_B9TX6N-Wh_T9Cbh6bxEr0CpB6lgqNDIvTy_x1TvYjCkcqvvrkj9VFNhpjIPnilV8gGpGULUJq_RD8TwDkJ4PJ=w1280",
    feedback:
      "We wanted a Vastu-compliant modern duplex with clear stage payments. RSDC Buildcon delivered on schedule and handled all design and site execution smoothly.",
    feedbackStatus: "Verified owner feedback",
  },
  {
    name: "Mr. Abhisek",
    location: "Raipur",
    href: "https://www.rsdcbuildcon.com/construction/projects/abhisekh",
    image:
      "https://lh7-us.googleusercontent.com/sitesv-images-rt/APXyLQfy4w1g7c_DdWl7aBwJMOinaDnztFmBecOfgfwnAfOVUf3PjDAEixmIj7YNQ8kNmYWWLP0L8R6LNegzUOpq9a9kMDgIRZIH8Pab6dYKwr5yA8dq6GCAjoKMidSh7AqAuaITB7uP4OYCWsWfNNutlTOr6bqtJyFDMRKqlhbMZ1kELMH3daRuLQf2qhLpmaQkWESTfX_jAw8eN9PeAEZrWdPLdzQjP2m_ugxzqYjm95E=w1280",
    feedback: "The team kept the work organized and created a home that feels personal and well finished.",
    feedbackStatus: "AI draft - confirm with owner",
  },
];

const clientInteriorPhotos = [
  {
    label: "Bedroom",
    client: "Ms. Dimpy",
    images: [
      "https://lh7-us.googleusercontent.com/sitesv-images-rt/APXyLQfY6BwpHoLzcXACXzBVMkkAJ8OXRQ6WSU7QVtE8jO1HmHW-JOW8gtUSRpk0XmmZrpjc5-zucJ9mC0N1PG9KXxBdlYZI3XuertjRYNUKAP4DICMhpUqXSSBDOk5H50oX3IVEe68Ug2e6fesjD0nAA3zYEEhENO-5Fbc2j1pVpEopYvjMbsbU9KCHRyOUs3s=w16383",
      "https://lh7-us.googleusercontent.com/sitesv-images-rt/APXyLQdqaMxlp0SqaYEorLVcTMKlKTY2vDgq6UzR9-dd4rS_XwGFGKEOUQt-ebjwnFRTEVJmU4M-IA5BVh56h4464x-A7oIzgBZU2TyxvSBgPMOfuHr3r5tYNEwqKMNmZjvjTCmKz3-6hlXr5r8rNMXwxlMToIV0oldPs6ozZaqAnAXrI0bjHK8TMl3WMYi6EAA=w16383",
      "https://lh7-us.googleusercontent.com/sitesv-images-rt/APXyLQc1GNMOvbjCxHbZfQ6bQxFKtJyaQHqjYxZVhJ-Gjq02qro6RVglus3-3T-SP_XxGmojn0CzrtXlrhAhyaSRT9SzOvhcBHmkjLvi45zM2vzFBfhF-6lXXZ4EhbwPN8unZs73NSZBnBOelkViSlCuJJhSa6-_gEhvFpCz9m72F2vgQ654Y9wybO357JIDxBY=w16383",
    ],
    slideLabels: ["Bedroom", "Hall", "Kitchen"],
    feedback: "The bedroom feels warm, practical, and carefully finished.",
  },
  {
    label: "Living Room",
    client: "Mr. Tannu Khan, Bhilai",
    images: [
      "https://lh7-us.googleusercontent.com/sitesv-images-rt/APXyLQdVGLtoxqV3qBkiteSOq17GfcGaphWJLFIoBwmiCB8opG1VL6wCKnW7K_hurZ6VtG8zQSPawzNjDwUEhPbj3oSynIUfSu4DtbNEAUqObF-m8cGRzc5ljv7K9KHQFF-m23lsbq5-MvN56K-sifbWXqq0gJ5WoA3-o8tyNOJb0NofJDNOSQW0UZ046nwmXS4=w16383",
      "https://lh7-us.googleusercontent.com/sitesv-images-rt/APXyLQeb-78zyT3tzCBMZYmYbLcK4UjYBS1s6OxtvWjpUQF9ftAatCj0HZx7kmh7UiL2_tpVXIjrb-PhdG4WvmS8YMg1dVq922zPmXfxACSKZiOtl_bEV23_Am3d_-VQOr0FNcyrO_bLH1hE8kPHmAyjRFGjz8ZoW2e-HNNx9RMPHCsqiLBTjRMBkeRSsU0z1vI=w16383",
      "https://lh7-us.googleusercontent.com/sitesv-images-rt/APXyLQe6OG9ScTKoIRUafV1Y3Edx4-RNmsd3IoUe2QQNyb04RyY32eclAtIWg20mMo20TVIVN0Y0a_40uPnQMuwMrJFfc_DUEatGT65gKT9X2hKv4L4Zmu7W6DYVeFEQxRvJgt3pQ6tdGgYHmKEKDhRbX2It9JHpNbKIyU6d5oDuZoStY3vtvY1K4Ixv3IQ_esc=w16383",
      "https://lh7-us.googleusercontent.com/sitesv-images-rt/APXyLQfGtUrAPE1v2yJY76-sDAd2m5NSqGZ33vwkKLkQQYW8HFSUobzych4M6XjcVgtykm6XjEdYUib9MiEZyuO6mJbz57TMdxIdqo-U2EiXzIC-cx0ZkErmn_I9n_hjgUhvHFfifb6nd-Lrrcqdr1DnqpY1m-AEVhJkkZr-wDaz5dU2yYxHKhWWidx1OcPQcgA=w16383",
    ],
    slideLabels: ["Hall", "Bedroom", "Kitchen", "Bedroom"],
    feedback: "A comfortable living space with thoughtful planning and careful finishing.",
  },
  {
    label: "Home Interior",
    client: "Mr. Yusuf",
    images: [
      "https://lh7-us.googleusercontent.com/sitesv-images-rt/APXyLQeqQBq2SaAWQMMOmfO8MTRSZvQzuFcAZfQdAszxs8V4ZujnDe0axOxTSTSwZ7_NhgNWlclMh7zRaeDkb54eZMaw2Ik4SL1lwt-ciPE8_9h0ZytAFlItKECLqc3dXvzFqGHP0VBTP_K7N9dh8451gjj4AwX48sgSIEkMDk3B8RDj8p-UabiANm-vSfCdSTs=w16383",
      "https://lh7-us.googleusercontent.com/sitesv-images-rt/APXyLQfexZDc4K5dIvXRYMjmyWZFCPyZeks4lakenGG9Hu2Q4dqX3GTmAf2-6mzi3fBLssACELqUDWlDP4RXW-16uVccy5vW3wearD03GWSPzEUtPYn3D41HGaMoHHhC0VEg_CwAlMfRAbqAl0BShotmQFRJ4Ti4jeFk9mj19mXRizti50a4aA0SOq_wwo7j_Us=w16383",
      "https://lh7-us.googleusercontent.com/sitesv-images-rt/APXyLQcQ9U75MNOUFPqqdkdDSNC8GvdWa8CHKrWxbdRmru76XJSJsIsDfR7Lp5PwgZnuukmxVa0BKfVUsZlfSoP7XGCQ23cCjMCmGIrjRW0wHP5IqRw0n5S2a46226CZKww1391AT7n-uuieCSTt44KosEHXu-8TZdeyAi4tg6P2xXIXjOph2zTBrGbQBB2t=w16383",
    ],
    slideLabels: ["Kitchen", "Bedroom", "Hall"],
    feedback: "Thoughtful details and quality finishes make the home feel inviting and complete.",
  },
];

export default function InteriorServicePage() {
  return (
    <div className="bg-canvas pb-20">
      <div className="border-b border-line bg-surface">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-4 flex items-center gap-2 text-xs text-ink-muted">
          <Link href="/" className="hover:text-ink">Home</Link>
          <span>/</span>
          <Link href="/services" className="hover:text-ink">Services</Link>
          <span>/</span>
          <span className="text-ink font-semibold">Interior Design</span>
        </div>
      </div>

      <section className="bg-charcoal text-white py-14 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 grid grid-cols-1 gap-10 lg:grid-cols-12 items-center">
          <div className="lg:col-span-7 space-y-5">
            <p className="text-xs font-bold uppercase tracking-widest text-brass">
              Interior Design · Bhilai · Durg · Raipur
            </p>
            <h1 className="font-display text-3xl sm:text-5xl font-bold text-white leading-tight">
              Interior Design &amp; Turnkey Solutions
            </h1>
            <p className="text-sm sm:text-base text-white/80 leading-relaxed max-w-2xl">
              Transform homes and commercial spaces with interiors tailored to your needs. Choose a complete turnkey solution or individual design and supervision services, from modular kitchens and wardrobes to complete duplex transformations.
            </p>
            <div className="flex flex-wrap gap-3 pt-2">
              <QuoteTriggerButton
                prefill={{ service: "Interior Design" }}
                className="inline-flex items-center gap-2 rounded-xl bg-brass px-6 py-3 text-sm font-semibold text-white hover:bg-brass-dark"
              >
                Book Interior Consultation
                <ArrowRight className="h-4 w-4" />
              </QuoteTriggerButton>
              <Link
                href="/projects?category=interior"
                className="inline-flex items-center gap-2 rounded-xl border border-white/25 px-5 py-3 text-sm font-semibold text-white hover:bg-white/10"
              >
                View Interior Projects
              </Link>
            </div>
          </div>
          <div className="lg:col-span-5">
            <div className="relative aspect-[4/3] overflow-hidden rounded-2xl border border-white/15 shadow-xl">
              <Image
                src="/images/luxury-interior.jpg"
                alt="Warm minimalist luxury Indian living room interior by RSDC Buildcon"
                fill
                sizes="(max-width: 1024px) 100vw, 40vw"
                className="object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-16 space-y-16">
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-2 lg:items-center">
          <div className="space-y-4">
            <p className="text-xs font-bold uppercase tracking-widest text-brass-dark">Thoughtful Spaces, Built Around You</p>
            <h2 className="text-2xl sm:text-3xl font-bold text-ink">
              Transform Your Space with RSDC Buildcon&apos;s Interior Design Services
            </h2>
            <p className="text-sm sm:text-base text-ink-secondary leading-relaxed">
              We design interiors for homes and commercial spaces across Bhilai, Durg, and Raipur. With 12+ years of architectural experience, our team brings practical planning and considered design to homes, restaurants, and modern offices.
            </p>
          </div>
          <div className="rounded-2xl border border-line bg-surface p-6 sm:p-8">
            <h3 className="text-lg font-bold text-ink">Why Choose RSDC Buildcon?</h3>
            <p className="mt-3 text-sm text-ink-secondary leading-relaxed">
              From a single-room refresh to a complete turnkey interior, we tailor the scope to your needs. Review 3D designs and a detailed estimate before execution, then rely on coordinated, supervised work through handover.
            </p>
            <div className="mt-5 flex flex-wrap gap-2 text-xs font-semibold text-brass-dark">
              <span className="rounded-full bg-brass-soft px-3 py-1.5">Design &amp; 3D previews</span>
              <span className="rounded-full bg-brass-soft px-3 py-1.5">Transparent estimates</span>
              <span className="rounded-full bg-brass-soft px-3 py-1.5">Turnkey or supervision</span>
            </div>
          </div>
        </div>

        <div className="space-y-6">
          <h2 className="text-2xl sm:text-3xl font-bold text-ink">Room-by-Room Interior Scope</h2>
          <div className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
            {interiorScope.map((item) => (
              <div key={item.name} className="rounded-2xl border border-line bg-surface p-6 space-y-2">
                <h3 className="text-base font-bold text-ink flex items-start gap-2">
                  <CheckCircle2 className="h-4 w-4 text-forest shrink-0 mt-1" />
                  <span>{item.name}</span>
                </h3>
                <p className="text-sm text-ink-secondary leading-relaxed">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>

        <div className="space-y-6">
          <h2 className="text-2xl sm:text-3xl font-bold text-ink">Our Process</h2>
          <div className="grid grid-cols-1 gap-5 md:grid-cols-3">
            {steps.map((s) => (
              <div key={s.num} className="rounded-2xl border border-line bg-surface p-6 space-y-2.5">
                <span className="inline-flex h-9 w-9 items-center justify-center rounded-lg bg-brass-soft font-display text-sm font-bold text-brass-dark">
                  {s.num}
                </span>
                <h3 className="text-base font-bold text-ink">{s.title}</h3>
                <p className="text-sm text-ink-secondary">{s.desc}</p>
              </div>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 gap-8 rounded-2xl bg-charcoal p-7 text-white sm:p-9 lg:grid-cols-[1fr_auto] lg:items-center">
          <div className="space-y-3">
            <p className="text-xs font-bold uppercase tracking-widest text-brass">Quality &amp; Timely Delivery</p>
            <h2 className="font-display text-2xl font-bold text-white">Well-finished interiors, delivered with care</h2>
            <p className="max-w-3xl text-sm leading-relaxed text-white/75">
              We follow applicable Indian standards and coordinate each stage to deliver quality workmanship on schedule—without compromising the agreed scope or finish.
            </p>
          </div>
          <QuoteTriggerButton
            prefill={{ service: "Interior Design" }}
            className="inline-flex items-center justify-center gap-2 rounded-xl bg-brass px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-brass-dark"
          >
            Discuss Your Interior
            <ArrowRight className="h-4 w-4" />
          </QuoteTriggerButton>
        </div>

        <div className="space-y-10">
          <div className="space-y-6">
            <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
              <div>
                <p className="text-xs font-bold uppercase tracking-widest text-brass-dark">Our Projects</p>
                <h2 className="mt-1 text-2xl font-bold text-ink sm:text-3xl">Interior work by RSDC Buildcon</h2>
              </div>
              <Link href="/projects?category=interior" className="inline-flex items-center gap-1.5 text-sm font-semibold text-brass-dark hover:underline">
                View all interior projects <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
            <div className="grid grid-cols-1 gap-5 md:grid-cols-3">
              {clientProjects.map((project) => (
                <a
                  key={project.name}
                  href={project.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group overflow-hidden rounded-2xl border border-line bg-surface transition-shadow hover:shadow-md"
                >
                  <div className="relative aspect-[16/9] overflow-hidden bg-charcoal">
                    <Image
                      src={project.image}
                      alt={`${project.name}'s interior project in ${project.location}`}
                      fill
                      unoptimized
                      sizes="(max-width: 768px) 100vw, 33vw"
                      className="object-cover transition-transform duration-500 group-hover:scale-103"
                    />
                  </div>
                  <div className="flex items-center justify-between gap-3 p-5">
                    <h3 className="text-base font-bold text-ink group-hover:text-brass-dark">{project.name}</h3>
                    <span className="text-sm text-ink-secondary">{project.location}</span>
                  </div>
                  <div className="space-y-2 border-t border-line px-5 pb-5 pt-4">
                    <p className="text-[10px] font-bold uppercase tracking-wider text-brass-dark">{project.feedbackStatus}</p>
                    <p className="text-sm italic leading-relaxed text-ink-secondary">&ldquo;{project.feedback}&rdquo;</p>
                  </div>
                </a>
              ))}
            </div>
          </div>

          <div className="space-y-5">
            <div>
              <p className="text-xs font-bold uppercase tracking-widest text-brass-dark">Client Spaces</p>
              <h2 className="mt-1 text-2xl font-bold text-ink sm:text-3xl">Interior details from our projects</h2>
            </div>
            <InteriorClientCarousel photos={clientInteriorPhotos} />
          </div>
        </div>
      </section>
    </div>
  );
}
