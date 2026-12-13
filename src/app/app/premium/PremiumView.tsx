"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { IconCheck, IconCrown } from "@/components/app/Icons";
import { Sheet } from "@/components/app/Sheet";
import { PosterCanvas } from "@/components/poster/PosterCanvas";
import { PLANS, PREMIUM_PERKS } from "@/lib/site";
import { actions, isPremiumActive, useAppState, useHydrated } from "@/lib/store";
import { TEMPLATES, getTemplate, optionsFromTemplate } from "@/lib/templates";

type PlanId = (typeof PLANS)[number]["id"];

export function PremiumView() {
  const router = useRouter();
  const from = useSearchParams().get("from");
  const hydrated = useHydrated();
  const profile = useAppState((s) => s.profile);
  const active = useAppState((s) => isPremiumActive(s.premium));
  const [plan, setPlan] = useState<PlanId>("monthly");
  const [checkout, setCheckout] = useState(false);
  const [method, setMethod] = useState<"upi" | "card">("upi");
  const [paying, setPaying] = useState(false);
  const [done, setDone] = useState(false);

  const preview = useMemo(() => {
    const t = (from && getTemplate(from)) || TEMPLATES.find((x) => x.premium)!;
    return { t, options: { ...optionsFromTemplate(t, profile), frame: "gold" as const } };
  }, [from, profile]);

  const selected = PLANS.find((p) => p.id === plan)!;

  function start() {
    if (!profile.loggedIn) {
      router.push(`/app/login?next=${encodeURIComponent(`/app/premium${from ? `?from=${from}` : ""}`)}`);
      return;
    }
    setCheckout(true);
  }

  async function pay() {
    setPaying(true);
    await new Promise((r) => setTimeout(r, 1200));
    actions.buyPremium(selected.id, selected.days);
    setPaying(false);
    setDone(true);
  }

  return (
    <div className="grid gap-8 lg:grid-cols-[380px_1fr] lg:items-start">
      <div className="mx-auto w-full max-w-sm overflow-hidden rounded-2xl shadow-xl ring-1 ring-stone-200">
        <PosterCanvas options={preview.options} seed={preview.t.seed} resolution={0.5} />
      </div>
      <div>
        <span className="inline-flex items-center gap-1.5 rounded-full bg-amber-100 px-3 py-1 text-sm font-semibold text-amber-800">
          <IconCrown className="h-4 w-4" /> Premium
        </span>
        <h1 className="mt-3 text-3xl font-bold">Look your best on every wish</h1>
        <ul className="mt-5 space-y-2.5">
          {PREMIUM_PERKS.map((p) => (
            <li key={p} className="flex items-start gap-2.5">
              <span className="mt-0.5 rounded-full bg-green-100 p-0.5 text-green-700">
                <IconCheck className="h-4 w-4" />
              </span>
              {p}
            </li>
          ))}
        </ul>

        {hydrated && active ? (
          <div className="mt-8 rounded-2xl bg-green-50 p-5 ring-1 ring-green-200">
            <p className="font-semibold text-green-800">You&apos;re on Premium. Enjoy!</p>
            <Link href={from ? `/app/edit/${from}` : "/app"} className="mt-3 inline-block rounded-xl bg-green-700 px-4 py-2 text-sm font-medium text-white">
              {from ? "Back to your poster" : "Start creating"}
            </Link>
          </div>
        ) : (
          <>
            <div className="mt-8 grid gap-3 sm:grid-cols-3" role="radiogroup" aria-label="Plans">
              {PLANS.map((p) => (
                <button
                  key={p.id}
                  role="radio"
                  aria-checked={plan === p.id}
                  onClick={() => setPlan(p.id)}
                  className={`relative rounded-2xl border-2 p-4 text-left transition ${plan === p.id ? "border-brand-500 bg-brand-50" : "border-stone-200 bg-white"}`}
                >
                  {"popular" in p && p.popular && (
                    <span className="absolute -top-2.5 left-4 rounded-full bg-brand-600 px-2 py-0.5 text-[10px] font-bold tracking-wide text-white uppercase">Popular</span>
                  )}
                  <span className="block text-sm font-medium text-stone-600">{p.label}</span>
                  <span className="mt-1 block text-2xl font-bold">₹{p.price}</span>
                  <span className="block text-xs text-stone-500">per {p.per} · {p.blurb}</span>
                </button>
              ))}
            </div>
            <button onClick={start} className="mt-5 w-full rounded-2xl bg-gradient-to-r from-amber-500 to-brand-600 py-4 text-lg font-semibold text-white shadow-lg sm:w-auto sm:px-12">
              Continue with {selected.label} · ₹{selected.price}
            </button>
            <p className="mt-3 text-xs text-stone-500">
              Demo checkout: no real payment is taken. See{" "}
              <Link href="/pricing-and-refunds" className="underline">
                pricing & refunds
              </Link>
              .
            </p>
          </>
        )}
      </div>

      <Sheet open={checkout} onClose={() => !paying && (setCheckout(false), setDone(false))} title={done ? "Payment successful" : "Checkout"}>
        {done ? (
          <div className="text-center">
            <span className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-green-100 text-green-700">
              <IconCheck className="h-8 w-8" />
            </span>
            <p className="mt-3 font-semibold">Premium is active</p>
            <p className="text-sm text-muted">Your watermark is gone and every frame is unlocked.</p>
            <button
              onClick={() => {
                setCheckout(false);
                setDone(false);
                router.push(from ? `/app/edit/${from}` : "/app");
              }}
              className="mt-5 w-full rounded-2xl bg-brand-600 py-3.5 font-semibold text-white"
            >
              {from ? "Back to your poster" : "Start creating"}
            </button>
          </div>
        ) : (
          <div>
            <div className="flex items-center justify-between rounded-xl bg-stone-50 px-4 py-3">
              <span>{selected.label} plan</span>
              <span className="font-semibold">₹{selected.price}</span>
            </div>
            <p className="mt-5 mb-2 text-sm font-medium">Pay with</p>
            <div className="grid grid-cols-2 gap-2">
              {(["upi", "card"] as const).map((m) => (
                <button key={m} onClick={() => setMethod(m)} className={`rounded-xl border-2 py-3 font-medium ${method === m ? "border-brand-500 bg-brand-50" : "border-stone-200"}`}>
                  {m === "upi" ? "UPI" : "Card"}
                </button>
              ))}
            </div>
            <p className="mt-4 rounded-lg bg-amber-50 px-3 py-2 text-xs text-amber-900">
              This is a demo. Pressing Pay activates Premium on this device without charging you. No payment details are asked for or stored.
            </p>
            <button onClick={pay} disabled={paying} className="mt-5 w-full rounded-2xl bg-brand-600 py-3.5 font-semibold text-white disabled:opacity-60">
              {paying ? "Processing…" : `Pay ₹${selected.price} (demo)`}
            </button>
          </div>
        )}
      </Sheet>
    </div>
  );
}
