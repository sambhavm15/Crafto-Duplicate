"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { LanguagePicker } from "@/components/app/LanguagePicker";
import { PhotoUpload } from "@/components/app/PhotoUpload";
import { PosterCanvas } from "@/components/poster/PosterCanvas";
import { IconCrown, IconTrash } from "@/components/app/Icons";
import { FRAMES } from "@/components/app/Editor";
import { PLANS } from "@/lib/site";
import { actions, isPremiumActive, useAppState, useHydrated } from "@/lib/store";
import { getTemplate, optionsFromTemplate } from "@/lib/templates";

export function ProfileView() {
  const hydrated = useHydrated();
  const profile = useAppState((s) => s.profile);
  const premium = useAppState((s) => s.premium);
  const posts = useAppState((s) => s.posts);
  const favorites = useAppState((s) => s.favorites);
  const active = useAppState((s) => isPremiumActive(s.premium));
  const [name, setName] = useState(profile.name);
  const [subtitle, setSubtitle] = useState(profile.subtitle);
  const [saved, setSaved] = useState(false);
  const [tab, setTab] = useState<"posts" | "favorites">("posts");

  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect -- sync form once the stored profile is read
    setName(profile.name);
    setSubtitle(profile.subtitle);
  }, [profile.name, profile.subtitle]);

  if (!hydrated) return <div className="h-64 animate-pulse rounded-2xl bg-stone-200" />;

  const plan = premium ? PLANS.find((p) => p.id === premium.plan) : null;

  return (
    <div className="grid gap-6 lg:grid-cols-[360px_1fr] lg:items-start">
      <div className="space-y-4">
        <section className="rounded-2xl bg-white p-6 ring-1 ring-stone-200">
          <PhotoUpload />
          <form
            className="mt-6 space-y-3"
            onSubmit={(e) => {
              e.preventDefault();
              actions.updateProfile({ name: name.trim(), subtitle: subtitle.trim() });
              setSaved(true);
              setTimeout(() => setSaved(false), 2000);
            }}
          >
            <label className="block text-sm font-medium">
              Name
              <input value={name} onChange={(e) => setName(e.target.value)} maxLength={40} className="mt-1 w-full rounded-xl border border-stone-300 px-3.5 py-2.5" />
            </label>
            <label className="block text-sm font-medium">
              Tagline
              <input value={subtitle} onChange={(e) => setSubtitle(e.target.value)} maxLength={50} className="mt-1 w-full rounded-xl border border-stone-300 px-3.5 py-2.5" placeholder="City, business or phone" />
            </label>
            <button className="w-full rounded-xl bg-brand-600 py-2.5 font-semibold text-white">{saved ? "Saved ✓" : "Save"}</button>
          </form>
        </section>

        <section className="rounded-2xl bg-white p-6 ring-1 ring-stone-200">
          <h2 className="font-semibold">Default name frame</h2>
          <div className="mt-3 flex flex-wrap gap-2">
            {FRAMES.map((f) => (
              <button
                key={f.id}
                onClick={() => actions.updateProfile({ defaultFrame: f.id })}
                className={`rounded-full px-3.5 py-1.5 text-sm ${profile.defaultFrame === f.id ? "bg-ink text-white" : "bg-stone-100"}`}
              >
                {f.label} {f.premium ? "👑" : ""}
              </button>
            ))}
          </div>
        </section>

        <section className="rounded-2xl bg-white p-6 ring-1 ring-stone-200">
          <h2 className="mb-3 font-semibold">Languages</h2>
          <LanguagePicker value={profile.languages} onChange={(languages) => languages.length && actions.updateProfile({ languages })} />
        </section>

        <section className="rounded-2xl bg-white p-6 ring-1 ring-stone-200">
          <h2 className="font-semibold">Account</h2>
          {profile.loggedIn ? (
            <>
              <p className="mt-1 text-sm text-muted">Signed in as +91 {profile.phone}</p>
              <button onClick={() => actions.logout()} className="mt-3 text-sm font-medium text-red-600">
                Sign out
              </button>
            </>
          ) : (
            <>
              <p className="mt-1 text-sm text-muted">Sign in with your phone number to buy Premium.</p>
              <Link href="/app/login?next=/app/profile" className="mt-3 inline-block rounded-xl bg-ink px-4 py-2 text-sm font-medium text-white">
                Sign in
              </Link>
            </>
          )}
          <div className="mt-5 border-t border-stone-100 pt-4">
            <h3 className="flex items-center gap-1.5 text-sm font-semibold">
              <IconCrown className="h-4 w-4 text-amber-500" /> Premium
            </h3>
            {active && premium && plan ? (
              <>
                <p className="mt-1 text-sm text-muted">
                  {plan.label} plan · renews {new Date(premium.until).toLocaleDateString("en-IN", { day: "numeric", month: "short", year: "numeric" })}
                </p>
                <button onClick={() => actions.cancelPremium()} className="mt-2 text-sm text-stone-600 underline">
                  Cancel subscription
                </button>
              </>
            ) : (
              <Link href="/app/premium" className="mt-1 inline-block text-sm font-medium text-brand-700">
                Remove watermark & unlock everything →
              </Link>
            )}
          </div>
          <button
            onClick={() => {
              if (confirm("Delete your profile, photo and saved posts from this device?")) actions.resetAll();
            }}
            className="mt-5 text-xs text-stone-400 underline"
          >
            Delete all my data from this device
          </button>
        </section>
      </div>

      <section>
        <div className="mb-4 flex gap-2">
          <button onClick={() => setTab("posts")} className={`rounded-full px-4 py-2 text-sm font-medium ${tab === "posts" ? "bg-ink text-white" : "bg-white ring-1 ring-stone-200"}`}>
            My Posts ({posts.length})
          </button>
          <button onClick={() => setTab("favorites")} className={`rounded-full px-4 py-2 text-sm font-medium ${tab === "favorites" ? "bg-ink text-white" : "bg-white ring-1 ring-stone-200"}`}>
            Favourites ({favorites.length})
          </button>
        </div>
        {tab === "posts" ? (
          posts.length === 0 ? (
            <Empty text="Posters you save from the editor show up here." />
          ) : (
            <div className="grid grid-cols-2 gap-4 md:grid-cols-3">
              {posts.map((p) => {
                const t = getTemplate(p.templateId);
                if (!t) return null;
                return (
                  <div key={p.id} className="overflow-hidden rounded-xl bg-white ring-1 ring-stone-200">
                    <Link href={`/app/edit/${p.templateId}?post=${p.id}`}>
                      <PosterCanvas options={p.options} seed={t.seed} resolution={0.35} lazy />
                    </Link>
                    <div className="flex items-center justify-between px-3 py-2 text-xs text-stone-500">
                      <span className="truncate">{p.options.title}</span>
                      <button aria-label="Delete post" onClick={() => actions.deletePost(p.id)} className="p-1 hover:text-red-600">
                        <IconTrash className="h-4 w-4" />
                      </button>
                    </div>
                  </div>
                );
              })}
            </div>
          )
        ) : favorites.length === 0 ? (
          <Empty text="Tap the heart on any poster to keep it here." />
        ) : (
          <div className="grid grid-cols-2 gap-4 md:grid-cols-3">
            {favorites.map((id) => {
              const t = getTemplate(id);
              if (!t) return null;
              return (
                <Link key={id} href={`/app/edit/${id}`} className="overflow-hidden rounded-xl ring-1 ring-stone-200">
                  <PosterCanvas options={optionsFromTemplate(t, profile)} seed={t.seed} resolution={0.35} lazy />
                </Link>
              );
            })}
          </div>
        )}
      </section>
    </div>
  );
}

function Empty({ text }: { text: string }) {
  return (
    <div className="rounded-2xl bg-white p-10 text-center text-muted ring-1 ring-stone-200">
      <p>{text}</p>
      <Link href="/app" className="mt-3 inline-block font-medium text-brand-700">
        Browse posters →
      </Link>
    </div>
  );
}
