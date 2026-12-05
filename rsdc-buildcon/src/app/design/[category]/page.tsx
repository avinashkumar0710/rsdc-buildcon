import { notFound, redirect } from "next/navigation";

const categoryDestinations: Record<string, string> = {
  residential: "/projects?category=residential",
  commercial: "/projects?category=commercial",
  "farm-house": "/projects?category=farm-house",
};

export default async function DesignCategoryAliasPage({
  params,
}: {
  params: Promise<{ category: string }>;
}) {
  const { category } = await params;
  const destination = categoryDestinations[category];

  if (!destination) {
    notFound();
  }

  redirect(destination);
}
