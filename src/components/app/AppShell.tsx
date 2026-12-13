"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { isPremiumActive, useAppState, useHydrated } from "@/lib/store";
import { Logo } from "../site/Logo";
import { IconCalendar, IconCrown, IconHome, IconPlus, IconUser } from "./Icons";
import { Onboarding } from "./Onboarding";

const TABS = [
  { href: "/app", label: "Home", icon: IconHome },
  { href: "/app/festivals", label: "Festivals", icon: IconCalendar },
  { href: "/app/create", label: "Create", icon: IconPlus },
  { href: "/app/premium", label: "Premium", icon: IconCrown },
  { href: "/app/profile", label: "Profile", icon: IconUser },
];

function isActive(path: string, href: string) {
  return href === "/app" ? path === "/app" || path.startsWith("/app/category") : path.startsWith(href);
}

export function AppShell({ children }: { children: React.ReactNode }) {
  const path = usePathname();
  const hydrated = useHydrated();
  const onboarded = useAppState((s) => s.profile.onboarded);
  const photo = useAppState((s) => s.profile.photo);
  const premium = useAppState((s) => isPremiumActive(s.premium));
  const showOnboarding = hydrated && !onboarded && !path.startsWith("/app/login");

  return (
    <div className="flex min-h-dvh flex-col bg-stone-50">
      <header className="sticky top-0 z-30 border-b border-stone-200 bg-white/95 backdrop-blur">
        <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-4 px-4">
          <Link href="/app" aria-label="App home">
            <Logo />
          </Link>
          <nav className="hidden items-center gap-1 md:flex">
            {TABS.map((t) => (
              <Link
                key={t.href}
                href={t.href}
                className={`flex items-center gap-2 rounded-full px-4 py-2 text-sm font-medium ${isActive(path, t.href) ? "bg-brand-50 text-brand-700" : "text-stone-600 hover:bg-stone-100"}`}
              >
                <t.icon className="h-4 w-4" />
                {t.label}
              </Link>
            ))}
          </nav>
          <div className="flex items-center gap-2">
            {!premium && (
              <Link href="/app/premium" className="flex items-center gap-1.5 rounded-full bg-gradient-to-r from-amber-400 to-brand-500 px-3.5 py-1.5 text-sm font-semibold text-white shadow-sm md:hidden">
                <IconCrown className="h-4 w-4" /> Premium
              </Link>
            )}
            <Link href="/app/profile" aria-label="Profile" className="h-9 w-9 overflow-hidden rounded-full bg-gradient-to-br from-brand-400 to-pink-600 ring-2 ring-white">
              {photo ? (
                // eslint-disable-next-line @next/next/no-img-element
                <img src={photo} alt="" className="h-full w-full object-cover" />
              ) : (
                <IconUser className="m-auto mt-2 h-5 w-5 text-white" />
              )}
            </Link>
          </div>
        </div>
      </header>
      <main className="mx-auto w-full max-w-6xl flex-1 px-4 pt-4 pb-28 md:pb-12">{children}</main>
      <nav className="fixed inset-x-0 bottom-0 z-30 border-t border-stone-200 bg-white pb-[env(safe-area-inset-bottom)] md:hidden">
        <div className="grid grid-cols-5">
          {TABS.map((t) => {
            const on = isActive(path, t.href);
            return (
              <Link key={t.href} href={t.href} className={`flex flex-col items-center gap-0.5 py-2.5 text-[11px] font-medium ${on ? "text-brand-700" : "text-stone-500"}`}>
                {t.href === "/app/create" ? (
                  <span className="-mt-6 mb-0.5 rounded-full bg-brand-600 p-3 text-white shadow-lg ring-4 ring-white">
                    <t.icon className="h-6 w-6" />
                  </span>
                ) : (
                  <t.icon className="h-6 w-6" />
                )}
                {t.label}
              </Link>
            );
          })}
        </div>
      </nav>
      {showOnboarding && <Onboarding />}
    </div>
  );
}
