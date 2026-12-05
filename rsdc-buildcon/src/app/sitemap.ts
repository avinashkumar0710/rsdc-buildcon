import type { MetadataRoute } from "next";
import { siteConfig, officeLocations } from "@/data/siteConfig";
import { housePlans } from "@/data/housePlans";
import { projects } from "@/data/projects";
import { blogPosts } from "@/data/content";

export default function sitemap(): MetadataRoute.Sitemap {
  const base = siteConfig.url;
  const now = new Date();

  const staticRoutes = [
    "",
    "/services",
    "/packages",
    "/cost-calculator",
    "/house-plans",
    "/projects",
    "/services/architecture",
    "/services/construction",
    "/services/interior",
    "/services/project-management",
    "/blogs",
    "/about",
    "/contact",
    "/privacy-policy",
    "/terms",
  ].map((route) => ({
    url: `${base}${route}`,
    lastModified: now,
    changeFrequency: "weekly" as const,
    priority: route === "" ? 1.0 : 0.85,
  }));

  const locationRoutes = officeLocations.map((loc) => ({
    url: `${base}/locations/${loc.slug}`,
    lastModified: now,
    changeFrequency: "monthly" as const,
    priority: 0.8,
  }));

  const projectRoutes = projects.map((p) => ({
    url: `${base}/projects/${p.slug}`,
    lastModified: now,
    changeFrequency: "monthly" as const,
    priority: 0.75,
  }));

  const planRoutes = housePlans.map((p) => ({
    url: `${base}/house-plans/${p.slug}`,
    lastModified: now,
    changeFrequency: "monthly" as const,
    priority: 0.75,
  }));

  const blogRoutes = blogPosts.map((b) => ({
    url: `${base}/blogs/${b.slug}`,
    lastModified: now,
    changeFrequency: "monthly" as const,
    priority: 0.7,
  }));

  return [...staticRoutes, ...locationRoutes, ...projectRoutes, ...planRoutes, ...blogRoutes];
}
