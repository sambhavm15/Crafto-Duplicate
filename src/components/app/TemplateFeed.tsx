"use client";

import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { CATEGORIES } from "@/lib/categories";
import { LANGUAGES } from "@/lib/languages";
import { actions, useAppState, useHydrated } from "@/lib/store";
import { TEMPLATES, categoriesForHour } from "@/lib/templates";
import type { Lang, Template } from "@/lib/types";
import { LanguagePicker } from "./LanguagePicker";
import { PosterCard } from "./PosterCard";
import { Sheet } from "./Sheet";

interface Props {
  category?: string;
  festival?: string;
  showChips?: boolean;
  /** order "All" by time of day */
  timeAware?: boolean;
}

export function TemplateFeed({ category: fixedCategory, festival, showChips = false, timeAware = false }: Props) {
  const langs = useAppState((s) => s.profile.languages);
  const hydrated = useHydrated();
  const [chip, setChip] = useState<string>("all");
  const [langOpen, setLangOpen] = useState(false);
  const [draft, setDraft] = useState<Lang[]>(langs);
  const [hour, setHour] = useState<number | null>(null);

  useEffect(() => {
    if (!timeAware) return;
    const update = () => setHour(new Date().getHours());
    update();
    const t = setInterval(update, 15 * 60 * 1000);
    return () => clearInterval(t);
  }, [timeAware]);

  const openLang = () => {
    setDraft(langs);
    setLangOpen(true);
  };

  const category = fixedCategory ?? (chip === "all" ? undefined : chip);

  const list = useMemo(() => {
    let l: Template[] = TEMPLATES.filter(
      (t) => (!category || t.category === category) && (!festival || t.festival === festival) && (langs.length === 0 || langs.includes(t.lang)),
    );
    if (!category && !festival && hour !== null) {
      const lead = categoriesForHour(hour);
      const rank = (t: Template) => {
        const i = lead.indexOf(t.category);
        return i === -1 ? lead.length : i;
      };
      l = [...l].sort((a, b) => rank(a) - rank(b));
    }
    return l;
  }, [category, festival, langs, hour]);

  return (
    <div>
      <div className="mb-4 flex flex-wrap items-center gap-2">
        {showChips && (
          <div className="no-scrollbar order-2 -mx-4 flex w-[calc(100%+2rem)] gap-2 overflow-x-auto px-4 sm:order-1 sm:mx-0 sm:w-auto sm:flex-1 sm:px-0" role="tablist" aria-label="Categories">
            <Chip on={chip === "all"} onClick={() => setChip("all")}>
              ✨ For you
            </Chip>
            {CATEGORIES.map((c) => (
              <Chip key={c.id} on={chip === c.id} onClick={() => setChip(c.id)}>
                {c.emoji} {c.label}
              </Chip>
            ))}
          </div>
        )}
        <button
          onClick={openLang}
          className="order-1 ml-auto max-w-full shrink-0 truncate rounded-full border border-stone-300 bg-white px-3.5 py-2 text-sm font-medium text-stone-700 sm:order-2"
        >
          🌐 {langs.length === LANGUAGES.length ? "All languages" : langs.map((l) => LANGUAGES.find((x) => x.id === l)?.native).join(", ") || "Languages"}
        </button>
      </div>

      {hydrated && list.length === 0 ? (
        <div className="rounded-2xl bg-white p-10 text-center ring-1 ring-stone-200">
          <p className="font-medium">No posters in your languages here yet.</p>
          <button onClick={openLang} className="mt-3 text-brand-700 underline">
            Add more languages
          </button>
          <p className="mt-2 text-sm text-muted">
            or <Link href="/app/create" className="text-brand-700 underline">create your own</Link>
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {list.map((t) => (
            <PosterCard key={t.id} template={t} />
          ))}
        </div>
      )}

      <Sheet open={langOpen} onClose={() => setLangOpen(false)} title="Languages">
        <LanguagePicker value={draft} onChange={setDraft} />
        <button
          disabled={draft.length === 0}
          onClick={() => {
            actions.updateProfile({ languages: draft });
            setLangOpen(false);
          }}
          className="mt-5 w-full rounded-2xl bg-brand-600 py-3.5 font-semibold text-white disabled:opacity-40"
        >
          Apply
        </button>
      </Sheet>
    </div>
  );
}

function Chip({ on, onClick, children }: { on: boolean; onClick: () => void; children: React.ReactNode }) {
  return (
    <button
      role="tab"
      aria-selected={on}
      onClick={onClick}
      className={`shrink-0 rounded-full px-4 py-2 text-sm font-medium whitespace-nowrap transition ${on ? "bg-ink text-white" : "bg-white text-stone-700 ring-1 ring-stone-200 hover:bg-stone-100"}`}
    >
      {children}
    </button>
  );
}
