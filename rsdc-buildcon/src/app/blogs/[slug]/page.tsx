import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, Clock, CheckCircle2, ArrowRight } from "lucide-react";
import { blogPosts } from "@/data/content";
import { siteConfig } from "@/data/siteConfig";

export function generateStaticParams() {
  return blogPosts.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const post = blogPosts.find((p) => p.slug === slug);
  if (!post) return { title: "Guide Not Found" };
  return {
    title: post.title,
    description: post.excerpt,
    alternates: { canonical: `/blogs/${post.slug}` },
  };
}

export default async function BlogDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const post = blogPosts.find((p) => p.slug === slug);
  if (!post) notFound();

  return (
    <div className="bg-canvas pb-20">
      <div className="border-b border-line bg-surface">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 py-4 flex items-center gap-2 text-xs text-ink-muted">
          <Link href="/" className="hover:text-ink">Home</Link>
          <span>/</span>
          <Link href="/blogs" className="hover:text-ink">Blogs</Link>
          <span>/</span>
          <span className="text-ink font-semibold truncate">{post.title}</span>
        </div>
      </div>

      <article className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 py-12 space-y-8">
        <Link
          href="/blogs"
          className="inline-flex items-center gap-1.5 text-xs font-semibold text-brass-dark hover:underline"
        >
          <ArrowLeft className="h-3.5 w-3.5" />
          Back to All Guides
        </Link>

        <header className="space-y-4">
          <div className="flex flex-wrap items-center gap-3 text-xs text-ink-muted">
            <span className="rounded-md bg-brass-soft px-2.5 py-1 font-bold text-brass-dark">
              {post.category}
            </span>
            <span>{post.publishedAt}</span>
            <span>·</span>
            <span className="inline-flex items-center gap-1">
              <Clock className="h-3.5 w-3.5" /> {post.readTime}
            </span>
            <span>·</span>
            <span>By {siteConfig.founder.name}, {siteConfig.brandName}</span>
          </div>
          <h1 className="font-display text-3xl sm:text-4xl font-bold text-ink leading-tight">
            {post.title}
          </h1>
          <p className="text-base text-ink-secondary leading-relaxed">{post.excerpt}</p>
        </header>

        <div className="overflow-hidden rounded-2xl border border-line bg-charcoal aspect-[16/9]">
          <img src={post.image} alt={post.title} className="h-full w-full object-cover" />
        </div>

        <div className="rounded-2xl border border-line bg-surface p-6 sm:p-10 space-y-8">
          {post.sections.map((sec) => (
            <section key={sec.heading} className="space-y-3">
              <h2 className="text-xl sm:text-2xl font-bold text-ink">{sec.heading}</h2>
              {sec.paragraphs.map((p) => (
                <p key={p} className="text-sm sm:text-base text-ink-secondary leading-relaxed">
                  {p}
                </p>
              ))}
              {sec.bullets && (
                <ul className="space-y-2.5 pt-2">
                  {sec.bullets.map((b) => (
                    <li key={b} className="flex items-start gap-2.5 text-sm sm:text-base text-ink">
                      <CheckCircle2 className="h-4 w-4 text-forest shrink-0 mt-1" />
                      <span>{b}</span>
                    </li>
                  ))}
                </ul>
              )}
            </section>
          ))}
        </div>

        {/* Bottom Conversion Banner */}
        <div className="rounded-2xl bg-charcoal text-white p-6 sm:p-8 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <p className="text-xs font-bold uppercase tracking-widest text-brass">Plan Your Budget</p>
            <h3 className="text-lg font-bold text-white mt-1">
              Estimate Your Exact Home Construction Cost in Seconds
            </h3>
          </div>
          <Link
            href="/cost-calculator"
            className="inline-flex items-center gap-2 rounded-xl bg-brass px-5 py-3 text-xs font-semibold text-white hover:bg-brass-dark shrink-0"
          >
            Open Cost Calculator
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </article>
    </div>
  );
}
