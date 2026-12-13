import { notFound } from "next/navigation";
import Link from "next/link";
import type { Metadata } from "next";
import { CATEGORIES, getCategory } from "@/lib/categories";
import { TemplateFeed } from "@/components/app/TemplateFeed";

export function generateStaticParams() {
  return CATEGORIES.map((c) => ({ slug: c.id }));
}

export async function generateMetadata({ params }: PageProps<"/app/category/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const c = getCategory(slug);
  return { title: c ? `${c.label} posters` : "Category" };
}

export default async function CategoryPage({ params }: PageProps<"/app/category/[slug]">) {
  const { slug } = await params;
  const c = getCategory(slug);
  if (!c) notFound();
  return (
    <>
      <Link href="/app" className="text-sm text-brand-700">← All posters</Link>
      <h1 className="mt-2 text-2xl font-bold">
        {c.emoji} {c.label} <span className="font-normal text-stone-500">· {c.hindi}</span>
      </h1>
      <p className="mb-5 text-muted">{c.blurb}</p>
      <TemplateFeed category={c.id} />
    </>
  );
}
