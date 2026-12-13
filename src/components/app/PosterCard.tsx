"use client";

import Link from "next/link";
import { useMemo } from "react";
import { useRouter } from "next/navigation";
import { languageName } from "@/lib/languages";
import { optionsFromTemplate } from "@/lib/templates";
import { actions, isPremiumActive, useAppState } from "@/lib/store";
import type { Template } from "@/lib/types";
import { PosterCanvas } from "../poster/PosterCanvas";
import { usePosterActions } from "../poster/usePosterActions";
import { IconCrown, IconDownload, IconEdit, IconHeart, IconShare, IconWhatsApp } from "./Icons";

export function PosterCard({ template }: { template: Template }) {
  const profile = useAppState((s) => s.profile);
  const premium = useAppState((s) => isPremiumActive(s.premium));
  const fav = useAppState((s) => s.favorites.includes(template.id));
  const router = useRouter();
  const { busy, message, download, share } = usePosterActions();
  const options = useMemo(() => optionsFromTemplate(template, profile), [template, profile]);
  const locked = !!template.premium && !premium;

  const guard = (fn: () => void) => () => (locked ? router.push(`/app/premium?from=${template.id}`) : fn());

  return (
    <article className="overflow-hidden rounded-2xl bg-white shadow-sm ring-1 ring-stone-200" data-testid="poster-card">
      <Link href={`/app/edit/${template.id}`} className="relative block" aria-label={`Edit ${template.title}`}>
        <PosterCanvas options={options} seed={template.seed} resolution={0.42} lazy />
        <span className="absolute top-3 left-3 flex gap-1.5">
          <span className="rounded-full bg-black/45 px-2.5 py-1 text-[11px] font-medium text-white">{languageName(template.lang)}</span>
          {template.premium && (
          <span className="flex items-center gap-1 rounded-full bg-gradient-to-r from-amber-400 to-brand-500 px-2.5 py-1 text-xs font-semibold text-white shadow">
            <IconCrown className="h-3.5 w-3.5" /> Premium
          </span>
          )}
        </span>
      </Link>
      <div className="flex items-center gap-1 px-2 py-2">
        <button
          onClick={guard(() => share(options, template.seed, "whatsapp"))}
          disabled={!!busy}
          className="flex flex-1 items-center justify-center gap-1.5 rounded-xl bg-[#25D366] px-3 py-2.5 text-sm font-semibold text-white hover:brightness-95 disabled:opacity-60"
        >
          <IconWhatsApp /> {busy === "whatsapp" ? "Preparing…" : "WhatsApp"}
        </button>
        <IconBtn label="Share" onClick={guard(() => share(options, template.seed))} disabled={!!busy}>
          <IconShare />
        </IconBtn>
        <IconBtn label="Download" onClick={guard(() => download(options, template.seed))} disabled={!!busy}>
          <IconDownload />
        </IconBtn>
        <IconBtn label="Edit" onClick={() => router.push(`/app/edit/${template.id}`)}>
          <IconEdit />
        </IconBtn>
        <IconBtn label={fav ? "Remove from favourites" : "Add to favourites"} onClick={() => actions.toggleFavorite(template.id)}>
          <IconHeart filled={fav} className={`h-5 w-5 ${fav ? "text-rose-500" : ""}`} />
        </IconBtn>
      </div>
      {message && <p className="px-3 pb-2 text-xs text-brand-800" role="status">{message}</p>}
    </article>
  );
}

function IconBtn({ label, onClick, disabled, children }: { label: string; onClick: () => void; disabled?: boolean; children: React.ReactNode }) {
  return (
    <button onClick={onClick} disabled={disabled} aria-label={label} title={label} className="rounded-xl p-2.5 text-stone-600 hover:bg-stone-100 disabled:opacity-50">
      {children}
    </button>
  );
}
