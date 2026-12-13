import { Suspense } from "react";
import type { Metadata } from "next";
import { PremiumView } from "./PremiumView";

export const metadata: Metadata = { title: "Premium" };

export default function PremiumPage() {
  return (
    <Suspense fallback={<div className="h-96 animate-pulse rounded-2xl bg-stone-200" />}>
      <PremiumView />
    </Suspense>
  );
}
