import { Suspense } from "react";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { TEMPLATES, getTemplate } from "@/lib/templates";
import { EditorWithPost } from "./EditorWithPost";

export function generateStaticParams() {
  return [...TEMPLATES.map((t) => ({ id: t.id })), { id: "custom" }];
}

export async function generateMetadata({ params }: PageProps<"/app/edit/[id]">): Promise<Metadata> {
  const { id } = await params;
  const t = getTemplate(id);
  return { title: t ? `Edit · ${t.title}` : "Edit" };
}

export default async function EditPage({ params }: PageProps<"/app/edit/[id]">) {
  const { id } = await params;
  if (!getTemplate(id)) notFound();
  return (
    <Suspense fallback={<div className="mx-auto aspect-[4/5] w-full max-w-md animate-pulse rounded-2xl bg-stone-200" />}>
      <EditorWithPost id={id} />
    </Suspense>
  );
}
