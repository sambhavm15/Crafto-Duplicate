import Link from "next/link";
import type { Metadata } from "next";
import { FESTIVALS } from "@/lib/festivals";
import { TEMPLATES } from "@/lib/templates";

export const metadata: Metadata = { title: "Festivals" };

export default function FestivalsPage() {
  return (
    <>
      <h1 className="text-2xl font-bold">🎉 Festival wishes</h1>
      <p className="mb-6 text-muted">Ready-made greetings for every celebration, with your name and photo.</p>
      <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-4">
        {FESTIVALS.map((f) => {
          const count = TEMPLATES.filter((t) => t.festival === f.id).length;
          return (
            <Link
              key={f.id}
              href={`/app/festivals/${f.id}`}
              className="group rounded-2xl bg-white p-4 ring-1 ring-stone-200 transition hover:-translate-y-0.5 hover:shadow-md"
            >
              <span className="text-3xl">{f.emoji}</span>
              <span className="mt-2 block font-semibold group-hover:text-brand-700">{f.name}</span>
              <span className="block text-sm text-stone-500">{f.hindi}</span>
              <span className="mt-1 block text-xs text-stone-400">{count} designs</span>
            </Link>
          );
        })}
      </div>
    </>
  );
}
