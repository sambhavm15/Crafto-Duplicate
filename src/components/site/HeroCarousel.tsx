"use client";

import { useEffect, useMemo, useState } from "react";
import { PosterCanvas } from "../poster/PosterCanvas";
import { getTemplate, optionsFromTemplate } from "@/lib/templates";
import { useAppState } from "@/lib/store";
import { IconBack } from "../app/Icons";

const IDS = ["gm-hi-01", "fe-diwali-hi-01", "mo-en-01", "dv-hi-01", "gm-en-09", "bd-en-01"];

export function HeroCarousel() {
  const profile = useAppState((s) => s.profile);
  const [i, setI] = useState(0);
  const [paused, setPaused] = useState(false);
  const slides = useMemo(
    () =>
      IDS.map((id) => getTemplate(id))
        .filter((t) => !!t)
        .map((t) => ({ t, options: { ...optionsFromTemplate(t, profile), name: profile.name || "Your Name", subtitle: profile.subtitle || "Your city" } })),
    [profile],
  );

  useEffect(() => {
    if (paused) return;
    const id = setInterval(() => setI((x) => (x + 1) % slides.length), 3500);
    return () => clearInterval(id);
  }, [paused, slides.length]);

  const go = (d: number) => setI((x) => (x + d + slides.length) % slides.length);

  return (
    <div className="relative mx-auto w-full max-w-[380px]" onMouseEnter={() => setPaused(true)} onMouseLeave={() => setPaused(false)}>
      <div className="absolute -inset-6 -z-10 rounded-[3rem] bg-gradient-to-br from-brand-200/70 via-pink-200/50 to-amber-100/60 blur-2xl" />
      <div className="relative overflow-hidden rounded-[2rem] border-[10px] border-ink bg-ink shadow-2xl">
        <div className="flex transition-transform duration-500" style={{ transform: `translateX(-${i * 100}%)` }}>
          {slides.map((s) => (
            <div key={s.t.id} className="w-full shrink-0">
              <PosterCanvas options={s.options} seed={s.t.seed} resolution={0.4} />
            </div>
          ))}
        </div>
      </div>
      <button onClick={() => go(-1)} aria-label="Previous" className="absolute top-1/2 -left-5 -translate-y-1/2 rounded-full bg-white p-2 text-brand-700 shadow-lg">
        <IconBack />
      </button>
      <button onClick={() => go(1)} aria-label="Next" className="absolute top-1/2 -right-5 -translate-y-1/2 rotate-180 rounded-full bg-white p-2 text-brand-700 shadow-lg">
        <IconBack />
      </button>
      <div className="mt-4 flex justify-center gap-1.5">
        {slides.map((s, k) => (
          <button key={s.t.id} onClick={() => setI(k)} aria-label={`Slide ${k + 1}`} className={`h-2 rounded-full transition-all ${k === i ? "w-6 bg-brand-600" : "w-2 bg-stone-300"}`} />
        ))}
      </div>
    </div>
  );
}
