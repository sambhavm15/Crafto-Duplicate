"use client";

import Link from "next/link";
import { useEffect, useId, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import { PAINTERS } from "@/lib/render/painters";
import { fileToDataUrl } from "@/lib/image";
import { BACKGROUND_CHOICES, TEXT_COLORS, optionsFromTemplate } from "@/lib/templates";
import { StorageFullError, actions, getState, isPremiumActive, useAppState, useHydrated } from "@/lib/store";
import type { FontKey, FrameStyle, PosterOptions, Template } from "@/lib/types";
import { PosterCanvas } from "../poster/PosterCanvas";
import { usePosterActions } from "../poster/usePosterActions";
import { IconBack, IconCrown, IconDownload, IconShare, IconWhatsApp } from "./Icons";
import { PhotoUpload } from "./PhotoUpload";
import { Sheet } from "./Sheet";

const TABS = ["Text", "Background", "Name & Photo", "Frame"] as const;
type Tab = (typeof TABS)[number];

const FONTS: { id: FontKey; label: string }[] = [
  { id: "sans", label: "Clean" },
  { id: "display", label: "Bold" },
  { id: "serif", label: "Classic" },
  { id: "script", label: "Script" },
];

export const FRAMES: { id: FrameStyle; label: string; premium?: boolean }[] = [
  { id: "classic", label: "Classic" },
  { id: "minimal", label: "Minimal" },
  { id: "badge", label: "Badge" },
  { id: "gold", label: "Gold", premium: true },
  { id: "ribbon", label: "Ribbon", premium: true },
  { id: "none", label: "No frame" },
];

export const PREMIUM_FRAMES: FrameStyle[] = FRAMES.filter((f) => f.premium).map((f) => f.id);

/** Why this poster needs premium, or null if it's free. */
export function premiumReason(t: Template, o: PosterOptions): string | null {
  if (t.premium) return "This is a Premium template.";
  if (PREMIUM_FRAMES.includes(o.frame)) return `The ${o.frame === "gold" ? "Gold" : "Ribbon"} frame is a Premium frame.`;
  if (o.painter === "image") return "Custom photo backgrounds are a Premium feature.";
  return null;
}

export function Editor({ template, postId }: { template: Template; postId?: string | null }) {
  const hydrated = useHydrated();
  if (!hydrated) {
    return <div className="mx-auto aspect-[4/5] w-full max-w-md animate-pulse rounded-2xl bg-stone-200" />;
  }
  return <EditorInner key={`${template.id}:${postId ?? ""}`} template={template} postId={postId ?? null} />;
}

function initialOptions(template: Template, postId: string | null): { options: PosterOptions; postId: string | null } {
  const s = getState();
  const post = postId ? s.posts.find((p) => p.id === postId && p.templateId === template.id) : undefined;
  if (post) return { options: post.options, postId: post.id };
  return { options: optionsFromTemplate(template, s.profile), postId: null };
}

function EditorInner({ template, postId: initialPostId }: { template: Template; postId: string | null }) {
  const router = useRouter();
  const [{ options: initial, postId: startId }] = useState(() => initialOptions(template, initialPostId));
  const [o, setO] = useState<PosterOptions>(initial);
  const [postId, setPostId] = useState<string | null>(startId);
  const [tab, setTab] = useState<Tab>(template.id === "custom" ? "Text" : "Name & Photo");
  const [paywall, setPaywall] = useState<string | null>(null);
  const [note, setNote] = useState<string | null>(null);
  const premium = useAppState((s) => isPremiumActive(s.premium));
  const { busy, message, download, share } = usePosterActions();

  const set = <K extends keyof PosterOptions>(k: K, v: PosterOptions[K]) => setO((prev) => ({ ...prev, [k]: v }));
  const flash = (m: string) => {
    setNote(m);
    setTimeout(() => setNote(null), 2400);
  };

  const gate = (fn: () => void) => () => {
    const reason = premiumReason(template, o);
    if (reason && !premium) setPaywall(reason);
    else fn();
  };

  function save() {
    try {
      const id = actions.savePost({ templateId: template.id, options: o }, postId ?? undefined);
      setPostId(id);
      flash("Saved to My Posts");
    } catch (e) {
      flash(e instanceof StorageFullError ? e.message : "Couldn't save this post.");
    }
  }

  return (
    <div className="grid gap-6 lg:grid-cols-[minmax(0,460px)_1fr] lg:items-start">
      <div className="lg:sticky lg:top-20">
        <div className="mb-3 flex items-center justify-between">
          <button onClick={() => router.back()} className="flex items-center gap-1 text-sm text-stone-600 hover:text-ink">
            <IconBack className="h-4 w-4" /> Back
          </button>
          {template.premium && (
            <span className="flex items-center gap-1 rounded-full bg-amber-100 px-2.5 py-1 text-xs font-semibold text-amber-800">
              <IconCrown className="h-3.5 w-3.5" /> Premium template
            </span>
          )}
        </div>
        <div className="overflow-hidden rounded-2xl shadow-lg ring-1 ring-stone-200">
          <PosterCanvas options={o} seed={template.seed} resolution={0.6} />
        </div>
        <div className="mt-3 grid grid-cols-4 gap-2">
          <ActionBtn onClick={gate(() => share(o, template.seed, "whatsapp"))} className="col-span-2 bg-[#25D366] text-white" disabled={!!busy}>
            <IconWhatsApp /> {busy === "whatsapp" ? "Preparing…" : "WhatsApp"}
          </ActionBtn>
          <ActionBtn onClick={gate(() => share(o, template.seed))} className="bg-white ring-1 ring-stone-200" disabled={!!busy}>
            <IconShare /> <span className="sr-only sm:not-sr-only">Share</span>
          </ActionBtn>
          <ActionBtn onClick={gate(() => download(o, template.seed))} className="bg-white ring-1 ring-stone-200" disabled={!!busy}>
            <IconDownload /> <span className="sr-only sm:not-sr-only">Save</span>
          </ActionBtn>
        </div>
        <div className="mt-2 flex items-center justify-between text-sm">
          <button onClick={save} className="font-medium text-brand-700">
            {postId ? "Update in My Posts" : "Save to My Posts"}
          </button>
          <button onClick={() => setO(optionsFromTemplate(template, getState().profile))} className="text-stone-500">
            Reset
          </button>
        </div>
        {(message || note) && (
          <p className="mt-2 rounded-lg bg-brand-50 px-3 py-2 text-sm text-brand-800" role="status">
            {note ?? message}
          </p>
        )}
      </div>

      <div className="rounded-2xl bg-white p-4 ring-1 ring-stone-200 sm:p-6">
        <div className="no-scrollbar -mx-1 mb-5 flex gap-1 overflow-x-auto" role="tablist">
          {TABS.map((t) => (
            <button
              key={t}
              role="tab"
              aria-selected={tab === t}
              onClick={() => setTab(t)}
              className={`shrink-0 rounded-full px-4 py-2 text-sm font-medium ${tab === t ? "bg-brand-600 text-white" : "text-stone-600 hover:bg-stone-100"}`}
            >
              {t}
            </button>
          ))}
        </div>

        {tab === "Text" && (
          <div className="space-y-4">
            <Field label="Heading">
              <input value={o.title} maxLength={80} onChange={(e) => set("title", e.target.value)} className={input} />
            </Field>
            <Field label="Message">
              <textarea value={o.quote} maxLength={280} rows={4} onChange={(e) => set("quote", e.target.value)} className={input} />
            </Field>
            <Field label="Credit (optional)">
              <input value={o.author} maxLength={40} onChange={(e) => set("author", e.target.value)} className={input} placeholder="e.g. Kabir" />
            </Field>
            <Field label="Font">
              <div className="flex flex-wrap gap-2">
                {FONTS.map((f) => (
                  <Pill key={f.id} on={o.font === f.id} onClick={() => set("font", f.id)}>
                    {f.label}
                  </Pill>
                ))}
              </div>
            </Field>
            <Slider label="Text size" min={0.7} max={1.4} step={0.05} value={o.textScale} onChange={(v) => set("textScale", v)} />
            <Field label="Text colour">
              <div className="flex flex-wrap gap-2">
                {[o.palette.text, ...TEXT_COLORS.filter((c) => c !== o.palette.text)].map((c) => (
                  <button
                    key={c}
                    aria-label={`Colour ${c}`}
                    onClick={() => set("textColor", c)}
                    className={`h-9 w-9 rounded-full ring-2 ring-offset-2 ${o.textColor === c ? "ring-brand-500" : "ring-stone-200"}`}
                    style={{ background: c }}
                  />
                ))}
              </div>
            </Field>
          </div>
        )}

        {tab === "Background" && (
          <div>
            <div className="grid grid-cols-3 gap-3 sm:grid-cols-4">
              {BACKGROUND_CHOICES.map((b) => {
                const on = o.painter === b.painter && o.palette === b.palette;
                return (
                  <button
                    key={b.label}
                    onClick={() => setO((p) => ({ ...p, painter: b.painter, palette: b.palette, textColor: b.palette.text, bgImage: undefined }))}
                    className={`overflow-hidden rounded-xl text-left ring-2 ${on ? "ring-brand-500" : "ring-transparent"}`}
                  >
                    <BgSwatch painter={b.painter} palette={b.palette} seed={template.seed} />
                    <span className="block px-1 py-1 text-xs font-medium">{b.label}</span>
                  </button>
                );
              })}
            </div>
            <BgUpload
              premium={premium}
              onPaywall={() => setPaywall("Custom photo backgrounds are a Premium feature.")}
              onImage={(url) => setO((p) => ({ ...p, painter: "image", bgImage: url, textColor: "#ffffff" }))}
            />
          </div>
        )}

        {tab === "Name & Photo" && (
          <div className="space-y-4">
            <PhotoUpload size="h-24 w-24" />
            <Toggle label="Show my photo" checked={o.showPhoto} onChange={(v) => set("showPhoto", v)} />
            {o.showPhoto && (
              <>
                <Field label="Photo shape & side">
                  <div className="flex flex-wrap gap-2">
                    <Pill on={o.photoShape === "circle"} onClick={() => set("photoShape", "circle")}>Circle</Pill>
                    <Pill on={o.photoShape === "rounded"} onClick={() => set("photoShape", "rounded")}>Square</Pill>
                    <span className="mx-1 w-px bg-stone-200" />
                    <Pill on={o.photoSide === "left"} onClick={() => set("photoSide", "left")}>Left</Pill>
                    <Pill on={o.photoSide === "right"} onClick={() => set("photoSide", "right")}>Right</Pill>
                  </div>
                </Field>
                <Slider label="Zoom" min={1} max={3} step={0.05} value={o.photoZoom} onChange={(v) => set("photoZoom", v)} />
                <Slider label="Move left / right" min={-1} max={1} step={0.05} value={o.photoX} onChange={(v) => set("photoX", v)} />
                <Slider label="Move up / down" min={-1} max={1} step={0.05} value={o.photoY} onChange={(v) => set("photoY", v)} />
              </>
            )}
            <Field label="Name on poster">
              <input value={o.name} maxLength={40} onChange={(e) => set("name", e.target.value)} className={input} />
            </Field>
            <Field label="Tagline">
              <input value={o.subtitle} maxLength={50} onChange={(e) => set("subtitle", e.target.value)} className={input} placeholder="City, business or phone" />
            </Field>
            <button
              onClick={() => {
                actions.updateProfile({ name: o.name.trim(), subtitle: o.subtitle.trim() });
                flash("Saved as your default name");
              }}
              className="text-sm font-medium text-brand-700"
            >
              Use this name on all posters
            </button>
          </div>
        )}

        {tab === "Frame" && (
          <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">
            {FRAMES.map((f) => (
              <button
                key={f.id}
                onClick={() => set("frame", f.id)}
                className={`relative rounded-xl border-2 p-3 text-left ${o.frame === f.id ? "border-brand-500 bg-brand-50" : "border-stone-200 hover:border-stone-300"}`}
              >
                <FramePreview frame={f.id} />
                <span className="mt-2 block text-sm font-medium">{f.label}</span>
                {f.premium && (
                  <span className="absolute top-2 right-2 flex items-center gap-0.5 rounded-full bg-amber-100 px-1.5 py-0.5 text-[10px] font-semibold text-amber-800">
                    <IconCrown className="h-3 w-3" /> PRO
                  </span>
                )}
              </button>
            ))}
            <button
              onClick={() => {
                actions.updateProfile({ defaultFrame: o.frame });
                flash("This frame will be used on all posters");
              }}
              className="col-span-full mt-1 text-left text-sm font-medium text-brand-700"
            >
              Make this my default frame
            </button>
          </div>
        )}
      </div>

      <Sheet open={!!paywall} onClose={() => setPaywall(null)} title="Unlock with Premium">
        <div className="text-center">
          <span className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-gradient-to-br from-amber-300 to-brand-500 text-white">
            <IconCrown className="h-7 w-7" />
          </span>
          <p className="mt-3 font-medium">{paywall}</p>
          <p className="mt-1 text-sm text-muted">Premium also removes the watermark from every poster.</p>
          <Link href={`/app/premium?from=${template.id}`} className="mt-5 block rounded-2xl bg-brand-600 py-3.5 font-semibold text-white">
            See Premium plans
          </Link>
          {PREMIUM_FRAMES.includes(o.frame) && !template.premium && (
            <button
              onClick={() => {
                set("frame", "classic");
                setPaywall(null);
              }}
              className="mt-3 text-sm text-stone-600 underline"
            >
              Use the free Classic frame instead
            </button>
          )}
        </div>
      </Sheet>
    </div>
  );
}

const input = "w-full rounded-xl border border-stone-300 px-3.5 py-2.5 outline-none focus:border-brand-500 focus:ring-2 focus:ring-brand-200";

function Field({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <label className="block">
      <span className="mb-1.5 block text-sm font-medium text-stone-700">{label}</span>
      {children}
    </label>
  );
}

function Pill({ on, onClick, children }: { on: boolean; onClick: () => void; children: React.ReactNode }) {
  return (
    <button type="button" aria-pressed={on} onClick={onClick} className={`rounded-full px-4 py-1.5 text-sm font-medium ${on ? "bg-ink text-white" : "bg-stone-100 text-stone-700 hover:bg-stone-200"}`}>
      {children}
    </button>
  );
}

function Slider({ label, value, onChange, min, max, step }: { label: string; value: number; onChange: (v: number) => void; min: number; max: number; step: number }) {
  return (
    <label className="block">
      <span className="mb-1 flex justify-between text-sm font-medium text-stone-700">
        {label} <span className="text-stone-400">{value.toFixed(2)}</span>
      </span>
      <input type="range" min={min} max={max} step={step} value={value} onChange={(e) => onChange(Number(e.target.value))} className="w-full accent-brand-600" />
    </label>
  );
}

function Toggle({ label, checked, onChange }: { label: string; checked: boolean; onChange: (v: boolean) => void }) {
  return (
    <label className="flex cursor-pointer items-center justify-between rounded-xl bg-stone-50 px-4 py-3">
      <span className="text-sm font-medium">{label}</span>
      <input type="checkbox" checked={checked} onChange={(e) => onChange(e.target.checked)} className="h-5 w-5 accent-brand-600" />
    </label>
  );
}

function ActionBtn({ onClick, className, disabled, children }: { onClick: () => void; className: string; disabled?: boolean; children: React.ReactNode }) {
  return (
    <button onClick={onClick} disabled={disabled} className={`flex items-center justify-center gap-1.5 rounded-xl px-3 py-3 text-sm font-semibold disabled:opacity-60 ${className}`}>
      {children}
    </button>
  );
}

function BgSwatch({ painter, palette, seed }: { painter: (typeof BACKGROUND_CHOICES)[number]["painter"]; palette: (typeof BACKGROUND_CHOICES)[number]["palette"]; seed: number }) {
  const ref = useRef<HTMLCanvasElement>(null);
  useEffect(() => {
    const c = ref.current;
    const ctx = c?.getContext("2d");
    if (!c || !ctx) return;
    const s = c.width / 1080;
    ctx.setTransform(s, 0, 0, s, 0, 0);
    PAINTERS[painter](ctx, { w: 1080, h: 1350, palette, seed });
  }, [painter, palette, seed]);
  return <canvas ref={ref} width={162} height={202} className="block aspect-[4/5] w-full" />;
}

function BgUpload({ premium, onPaywall, onImage }: { premium: boolean; onPaywall: () => void; onImage: (url: string) => void }) {
  const id = useId();
  const [err, setErr] = useState<string | null>(null);
  return (
    <div className="mt-4 rounded-xl border-2 border-dashed border-stone-300 p-4 text-center">
      {premium ? (
        <label htmlFor={id} className="cursor-pointer text-sm font-medium text-brand-700">
          Upload your own background photo
        </label>
      ) : (
        <button onClick={onPaywall} className="text-sm font-medium text-brand-700">
          <IconCrown className="mr-1 inline h-4 w-4" />
          Upload your own background (Premium)
        </button>
      )}
      <input
        id={id}
        type="file"
        accept="image/*"
        className="sr-only"
        onChange={async (e) => {
          const f = e.target.files?.[0];
          if (!f) return;
          try {
            onImage(await fileToDataUrl(f, 1350, 0.82));
          } catch (x) {
            setErr((x as Error).message);
          }
        }}
      />
      {err && <p className="mt-1 text-sm text-red-600">{err}</p>}
    </div>
  );
}

function FramePreview({ frame }: { frame: FrameStyle }) {
  const band: Record<FrameStyle, React.ReactNode> = {
    classic: <div className="absolute inset-x-0 bottom-0 h-1/3 bg-gradient-to-t from-black/70 to-transparent" />,
    minimal: null,
    badge: <div className="absolute inset-x-2 bottom-2 h-4 rounded-full bg-white" />,
    gold: <div className="absolute inset-x-0 bottom-0 h-1/4 border-t-2 border-amber-300 bg-stone-900" />,
    ribbon: <div className="absolute inset-x-1 bottom-3 h-4 bg-amber-300" />,
    none: null,
  };
  return (
    <div className="relative aspect-[4/5] overflow-hidden rounded-lg bg-gradient-to-br from-brand-300 to-pink-400">
      <div className="absolute inset-x-4 top-4 h-2 rounded bg-white/80" />
      <div className="absolute inset-x-6 top-8 h-1.5 rounded bg-white/60" />
      {band[frame]}
      {frame !== "none" && (
        <div className={`absolute right-2 bottom-2 h-6 w-6 rounded-full bg-white ring-2 ${frame === "gold" ? "ring-amber-400" : "ring-white"}`} />
      )}
    </div>
  );
}
