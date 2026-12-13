"use client";

import { LANGUAGES } from "@/lib/languages";
import type { Lang } from "@/lib/types";
import { IconCheck } from "./Icons";

export function LanguagePicker({ value, onChange }: { value: Lang[]; onChange: (v: Lang[]) => void }) {
  return (
    <div className="grid grid-cols-2 gap-3">
      {LANGUAGES.map((l) => {
        const on = value.includes(l.id);
        return (
          <button
            key={l.id}
            type="button"
            aria-pressed={on}
            onClick={() => onChange(on ? value.filter((v) => v !== l.id) : [...value, l.id])}
            className={`relative rounded-2xl border-2 px-4 py-3 text-left transition ${on ? "border-brand-500 bg-brand-50" : "border-stone-200 hover:border-stone-300"}`}
          >
            <span className="block text-lg font-semibold">{l.native}</span>
            <span className="block text-xs text-muted">{l.english}</span>
            {on && (
              <span className="absolute top-2 right-2 rounded-full bg-brand-600 p-0.5 text-white">
                <IconCheck className="h-3.5 w-3.5" />
              </span>
            )}
          </button>
        );
      })}
    </div>
  );
}
