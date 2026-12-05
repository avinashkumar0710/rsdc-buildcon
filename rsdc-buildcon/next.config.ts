import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
  async redirects() {
    return [
      { source: "/design", destination: "/services/architecture", permanent: true },
      { source: "/design/residential", destination: "/projects?category=residential", permanent: true },
      { source: "/design/commercial", destination: "/projects?category=commercial", permanent: true },
      { source: "/design/farm-house", destination: "/projects?category=farm-house", permanent: true },
      { source: "/interior", destination: "/services/interior", permanent: true },
      { source: "/construction", destination: "/services/construction", permanent: true },
      { source: "/construction/projects", destination: "/projects?category=completed-turnkey", permanent: true },
      { source: "/construction/projects/:slug", destination: "/projects/:slug", permanent: true },
      { source: "/construction/cost-calculator", destination: "/cost-calculator", permanent: true },
      { source: "/project-management", destination: "/services/project-management", permanent: true },
      { source: "/Houseplan", destination: "/house-plans", permanent: true },
      { source: "/Houseplan/E", destination: "/house-plans?facing=east", permanent: true },
    ];
  },
};

export default nextConfig;
