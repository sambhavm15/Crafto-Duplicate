"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { upcomingFixedFestivals, type Festival } from "@/lib/festivals";
import { useAppState } from "@/lib/store";

function greeting(h: number) {
  if (h < 12) return "Good morning";
  if (h < 17) return "Good afternoon";
  return "Good evening";
}

export function HomeHeader() {
  const name = useAppState((s) => s.profile.name);
  const [now, setNow] = useState<{ hello: string; upcoming: (Festival & { date: Date })[] } | null>(null);
  useEffect(() => {
    const d = new Date();
    // eslint-disable-next-line react-hooks/set-state-in-effect -- the clock is only read on the client
    setNow({ hello: greeting(d.getHours()), upcoming: upcomingFixedFestivals(d, 45) });
  }, []);

  return (
    <section className="mb-5">
      <h1 className="text-2xl font-bold">
        {now?.hello ?? "Namaste"}
        {name ? `, ${name.split(" ")[0]}` : ""} 🙏
      </h1>
      <p className="text-muted">Pick a poster: it already has your name and photo on it.</p>
      {now && now.upcoming.length > 0 && (
        <div className="no-scrollbar -mx-4 mt-4 flex gap-3 overflow-x-auto px-4">
          {now.upcoming.map((f) => (
            <Link
              key={f.id}
              href={`/app/festivals/${f.id}`}
              className="flex shrink-0 items-center gap-3 rounded-2xl bg-gradient-to-r from-brand-500 to-pink-500 px-4 py-3 text-white shadow-sm"
            >
              <span className="text-2xl">{f.emoji}</span>
              <span>
                <span className="block text-sm font-semibold">{f.name}</span>
                <span className="block text-xs opacity-90">
                  {f.date.toLocaleDateString("en-IN", { day: "numeric", month: "short" })} · Wishes ready
                </span>
              </span>
            </Link>
          ))}
        </div>
      )}
    </section>
  );
}
