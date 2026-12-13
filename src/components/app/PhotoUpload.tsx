"use client";

import { useId, useState } from "react";
import { fileToDataUrl } from "@/lib/image";
import { actions, useAppState } from "@/lib/store";
import { IconCamera } from "./Icons";

export function PhotoUpload({ size = "h-28 w-28" }: { size?: string }) {
  const photo = useAppState((s) => s.profile.photo);
  const name = useAppState((s) => s.profile.name);
  const id = useId();
  const [error, setError] = useState<string | null>(null);

  async function onFile(file?: File) {
    if (!file) return;
    setError(null);
    try {
      const url = await fileToDataUrl(file, 640);
      actions.updateProfile({ photo: url });
    } catch (e) {
      setError((e as Error).message);
    }
  }

  return (
    <div className="flex flex-col items-center gap-2">
      <label htmlFor={id} className={`relative ${size} cursor-pointer overflow-hidden rounded-full bg-gradient-to-br from-brand-400 to-pink-600 ring-4 ring-white shadow-lg`}>
        {photo ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img src={photo} alt="Your photo" className="h-full w-full object-cover" />
        ) : (
          <span className="flex h-full w-full items-center justify-center text-4xl font-bold text-white">{(name.trim()[0] ?? "?").toUpperCase()}</span>
        )}
        <span className="absolute right-1 bottom-1 rounded-full bg-white p-1.5 text-brand-700 shadow">
          <IconCamera className="h-4 w-4" />
        </span>
      </label>
      <input id={id} type="file" accept="image/*" className="sr-only" onChange={(e) => onFile(e.target.files?.[0])} data-testid="photo-input" />
      <div className="flex gap-3 text-sm">
        <label htmlFor={id} className="cursor-pointer font-medium text-brand-700">
          {photo ? "Change photo" : "Add your photo"}
        </label>
        {photo && (
          <button type="button" className="text-stone-500" onClick={() => actions.updateProfile({ photo: null })}>
            Remove
          </button>
        )}
      </div>
      {error && <p className="text-sm text-red-600">{error}</p>}
    </div>
  );
}
