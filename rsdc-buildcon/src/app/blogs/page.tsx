import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, Clock } from "lucide-react";
import { blogPosts } from "@/data/content";

export const metadata: Metadata = {
  title: "Home-Building Guides, Vastu Tips & Construction Cost Blog",
  description:
    "Practical guides by Architect Rohit Singh on house construction costs in Bhilai & Raipur, East-facing 30×40 Vastu plans, turnkey vs. civil contracts, and municipal approvals.",
  alternates: { canonical: "/blogs" },
};

export default function BlogsPage() {
  return (
    <div className="bg-canvas pb-20">
      <section className="bg-charcoal text-white py-14 border-b border-white/10">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-3">
          <p className="text-xs font-bold uppercase tracking-widest text-brass">
            Homeowner Resource Hub
          </p>
          <h1 className="font-display text-3xl sm:text-5xl font-bold text-white">
            Architecture, Vastu &amp; Construction Guides
          </h1>
          <p className="text-sm sm:text-base text-white/75 max-w-2xl">
            Clear, practical advice from our Bhilai &amp; Raipur architectural studio to help you budget accurately, avoid contractor pitfalls, and design a smarter home.
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-14">
        <div className="grid grid-cols-1 gap-8 md:grid-cols-2">
          {blogPosts.map((post) => (
            <Link
              key={post.slug}
              href={`/blogs/${post.slug}`}
              className="group flex flex-col rounded-2xl border border-line bg-surface overflow-hidden shadow-xs hover:shadow-md transition-shadow"
            >
              <div className="aspect-[16/9] bg-charcoal overflow-hidden">
                <img
                  src={post.image}
                  alt={post.title}
                  className="h-full w-full object-cover group-hover:scale-103 transition-transform duration-500"
                />
              </div>
              <div className="p-6 flex-1 flex flex-col justify-between space-y-4">
                <div className="space-y-2.5">
                  <div className="flex items-center gap-3 text-xs text-ink-muted">
                    <span className="font-bold text-brass-dark uppercase tracking-wider">
                      {post.category}
                    </span>
                    <span>·</span>
                    <span>{post.publishedAt}</span>
                    <span>·</span>
                    <span className="inline-flex items-center gap-1">
                      <Clock className="h-3.5 w-3.5" /> {post.readTime}
                    </span>
                  </div>
                  <h2 className="text-xl font-bold text-ink group-hover:text-brass-dark transition-colors">
                    {post.title}
                  </h2>
                  <p className="text-sm text-ink-secondary leading-relaxed">{post.excerpt}</p>
                </div>

                <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-brass-dark pt-2">
                  Read Full Guide
                  <ArrowRight className="h-3.5 w-3.5" />
                </span>
              </div>
            </Link>
          ))}
        </div>
      </section>
    </div>
  );
}
