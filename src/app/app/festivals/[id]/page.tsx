import { notFound } from "next/navigation";
import Link from "next/link";
import type { Metadata } from "next";
import { FESTIVALS, getFestival } from "@/lib/festivals";
import { TemplateFeed } from "@/components/app/TemplateFeed";

export function generateStaticParams() {
  return FESTIVALS.map((f) => ({ id: f.id }));
}

export async function generateMetadata({ params }: PageProps<"/app/festivals/[id]">): Promise<Metadata> {
  const { id } = await params;
  const f = getFestival(id);
  return { title: f ? `${f.name} wishes` : "Festival" };
}

export default async function FestivalPage({ params }: PageProps<"/app/festivals/[id]">) {
  const { id } = await params;
  const f = getFestival(id);
  if (!f) notFound();
  return (
    <>
      <Link href="/app/festivals" className="text-sm text-brand-700">← All festivals</Link>
      <h1 className="mt-2 mb-5 text-2xl font-bold">
        {f.emoji} {f.name} <span className="font-normal text-stone-500">· {f.hindi}</span>
      </h1>
      <TemplateFeed category="festivals" festival={f.id} />
    </>
  );
}
