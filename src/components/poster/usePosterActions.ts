"use client";

import { useState } from "react";
import { exportPoster, posterFilename } from "@/lib/render/client";
import { downloadBlob, sharePoster } from "@/lib/share";
import { SITE } from "@/lib/site";
import { getState, isPremiumActive } from "@/lib/store";
import type { PosterOptions } from "@/lib/types";

export function usePosterActions() {
  const [busy, setBusy] = useState<null | "share" | "download" | "whatsapp">(null);
  const [message, setMessage] = useState<string | null>(null);

  const input = (options: PosterOptions, seed: number) => {
    const s = getState();
    return { options, seed, photo: options.showPhoto ? s.profile.photo : null, watermark: !isPremiumActive(s.premium) };
  };

  const flash = (m: string) => {
    setMessage(m);
    setTimeout(() => setMessage(null), 2600);
  };

  async function download(options: PosterOptions, seed: number) {
    setBusy("download");
    try {
      const blob = await exportPoster(input(options, seed));
      downloadBlob(blob, posterFilename(options.title));
      flash("Saved to your downloads");
    } catch (e) {
      flash((e as Error).message);
    } finally {
      setBusy(null);
    }
  }

  async function share(options: PosterOptions, seed: number, target: "any" | "whatsapp" = "any") {
    setBusy(target === "whatsapp" ? "whatsapp" : "share");
    try {
      const blob = await exportPoster(input(options, seed));
      const caption = `${options.title}${options.name ? ` — ${options.name}` : ""}\nMade with ${SITE.name}`;
      const r = await sharePoster(blob, posterFilename(options.title), caption, target);
      if (r === "downloaded") flash(target === "whatsapp" ? "Image downloaded. Attach it in WhatsApp" : "Sharing isn't supported here, so we downloaded it");
    } catch (e) {
      flash((e as Error).message);
    } finally {
      setBusy(null);
    }
  }

  return { busy, message, download, share };
}
