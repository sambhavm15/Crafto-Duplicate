"use client";

import { useState } from "react";
import { SITE } from "@/lib/site";
import { actions, useAppState } from "@/lib/store";
import type { Lang } from "@/lib/types";
import { Logo } from "../site/Logo";
import { LanguagePicker } from "./LanguagePicker";
import { PhotoUpload } from "./PhotoUpload";

export function Onboarding() {
  const profile = useAppState((s) => s.profile);
  const [step, setStep] = useState<0 | 1>(0);
  const [langs, setLangs] = useState<Lang[]>(profile.languages);
  const [name, setName] = useState(profile.name);
  const [subtitle, setSubtitle] = useState(profile.subtitle);

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto bg-gradient-to-b from-brand-50 to-white">
      <div className="mx-auto flex min-h-full max-w-md flex-col px-6 py-8">
        <Logo />
        <div className="mt-2 flex gap-1.5" aria-hidden>
          {[0, 1].map((i) => (
            <span key={i} className={`h-1.5 flex-1 rounded-full ${i <= step ? "bg-brand-500" : "bg-stone-200"}`} />
          ))}
        </div>
        {step === 0 ? (
          <div className="animate-rise mt-8 flex flex-1 flex-col">
            <h1 className="text-2xl font-bold">Choose your languages</h1>
            <p className="mt-1 text-muted">We&apos;ll show you wishes and quotes in these languages. You can change this any time.</p>
            <div className="mt-6">
              <LanguagePicker value={langs} onChange={setLangs} />
            </div>
            <button
              disabled={langs.length === 0}
              onClick={() => {
                actions.updateProfile({ languages: langs });
                setStep(1);
              }}
              className="mt-auto rounded-2xl bg-brand-600 py-4 font-semibold text-white disabled:opacity-40"
              style={{ marginTop: "2rem" }}
            >
              Continue
            </button>
          </div>
        ) : (
          <form
            className="animate-rise mt-8 flex flex-1 flex-col"
            onSubmit={(e) => {
              e.preventDefault();
              actions.updateProfile({ name: name.trim(), subtitle: subtitle.trim(), onboarded: true });
            }}
          >
            <h1 className="text-2xl font-bold">Make it yours</h1>
            <p className="mt-1 text-muted">Your name and photo appear on every poster you share.</p>
            <div className="mt-8">
              <PhotoUpload />
            </div>
            <label className="mt-8 block text-sm font-medium">
              Your name
              <input
                required
                maxLength={40}
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="e.g. Priya Sharma"
                className="mt-1.5 w-full rounded-xl border border-stone-300 px-4 py-3 text-base outline-none focus:border-brand-500 focus:ring-2 focus:ring-brand-200"
              />
            </label>
            <label className="mt-4 block text-sm font-medium">
              Tagline <span className="font-normal text-stone-500">(optional)</span>
              <input
                maxLength={50}
                value={subtitle}
                onChange={(e) => setSubtitle(e.target.value)}
                placeholder="e.g. Jaipur · Sharma Sweets"
                className="mt-1.5 w-full rounded-xl border border-stone-300 px-4 py-3 text-base outline-none focus:border-brand-500 focus:ring-2 focus:ring-brand-200"
              />
            </label>
            <div className="mt-auto flex gap-3 pt-8">
              <button type="button" onClick={() => setStep(0)} className="rounded-2xl border border-stone-300 px-5 py-4 font-medium">
                Back
              </button>
              <button type="submit" className="flex-1 rounded-2xl bg-brand-600 py-4 font-semibold text-white">
                Start sharing
              </button>
            </div>
            <p className="mt-4 text-center text-xs text-stone-500">Your photo stays on this device. {SITE.name} has no server that stores it.</p>
          </form>
        )}
      </div>
    </div>
  );
}
