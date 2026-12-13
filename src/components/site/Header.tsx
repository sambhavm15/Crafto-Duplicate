"use client";

import Link from "next/link";
import { useLayoutEffect, useState } from "react";
import { Logo } from "./Logo";

const NAV = [
  { href: "/about-us", label: "About Us" },
  { href: "/support", label: "Support" },
];

export function Header() {
  const [open, setOpen] = useState(false);
  useLayoutEffect(() => () => setOpen(false), []);
  return (
    <header className="sticky top-0 z-40 border-b border-stone-200/70 bg-white/90 backdrop-blur">
      <div className="mx-auto flex h-[74px] max-w-7xl items-center justify-between px-5 sm:px-8">
        <Link href="/" aria-label="Home">
          <Logo />
        </Link>
        <nav className="hidden items-center gap-8 md:flex">
          {NAV.map((n) => (
            <Link key={n.href} href={n.href} className="text-[15px] text-stone-700 hover:text-brand-700">
              {n.label}
            </Link>
          ))}
          <Link href="/app" className="rounded-lg bg-brand-600 px-6 py-2.5 text-[15px] font-medium text-white shadow-sm hover:bg-brand-700">
            Open App
          </Link>
        </nav>
        <button
          className="rounded-md p-2 md:hidden"
          aria-label={open ? "Close menu" : "Open menu"}
          aria-expanded={open}
          onClick={() => setOpen((o) => !o)}
        >
          <svg viewBox="0 0 24 24" className="h-7 w-7" fill="none" stroke="currentColor" strokeWidth="2">
            {open ? <path d="M6 6l12 12M18 6L6 18" /> : <path d="M3 6h18M3 12h18M3 18h18" />}
          </svg>
        </button>
      </div>
      {open && (
        <nav className="border-t border-stone-200 bg-white px-5 pb-5 md:hidden">
          {NAV.map((n) => (
            <Link key={n.href} href={n.href} onClick={() => setOpen(false)} className="block py-3 text-stone-700">
              {n.label}
            </Link>
          ))}
          <Link href="/app" onClick={() => setOpen(false)} className="mt-2 block rounded-lg bg-brand-600 px-6 py-3 text-center font-medium text-white">
            Open App
          </Link>
        </nav>
      )}
    </header>
  );
}
