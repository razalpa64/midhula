import { redirect } from "next/navigation";
import { CATALOGUE_CATEGORIES } from "@/lib/catalogue";

export function generateStaticParams() {
  return CATALOGUE_CATEGORIES.map((c) => ({ category: c.slug }));
}

export default async function CategoryPage({
  params,
}: {
  params: Promise<{ category: string }>;
}) {
  const { category } = await params;
  redirect(`/?cat=${encodeURIComponent(category)}`);
}
