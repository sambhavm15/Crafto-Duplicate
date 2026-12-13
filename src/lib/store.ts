"use client";

import { useSyncExternalStore } from "react";
import type { AppState, Premium, Profile, SavedPost } from "./types";

const KEY = "postr:v1";

export const DEFAULT_PROFILE: Profile = {
  name: "",
  subtitle: "",
  photo: null,
  languages: ["hi", "en"],
  phone: null,
  loggedIn: false,
  onboarded: false,
  defaultFrame: "classic",
};

export const DEFAULT_STATE: AppState = { profile: DEFAULT_PROFILE, premium: null, posts: [], favorites: [] };

let state: AppState = DEFAULT_STATE;
let loaded = false;
const listeners = new Set<() => void>();

function load() {
  if (loaded || typeof window === "undefined") return;
  loaded = true;
  try {
    const raw = window.localStorage.getItem(KEY);
    if (raw) {
      const parsed = JSON.parse(raw) as Partial<AppState>;
      state = {
        ...DEFAULT_STATE,
        ...parsed,
        profile: { ...DEFAULT_PROFILE, ...(parsed.profile ?? {}) },
      };
    }
  } catch {
    state = DEFAULT_STATE;
  }
  window.addEventListener("storage", (e) => {
    if (e.key !== KEY) return;
    loaded = false;
    load();
    listeners.forEach((l) => l());
  });
}

export class StorageFullError extends Error {}

function persist(next: AppState) {
  try {
    window.localStorage.setItem(KEY, JSON.stringify(next));
  } catch (e) {
    if (e instanceof DOMException) throw new StorageFullError("Your browser storage is full. Delete a few saved posts or use a smaller photo.");
    throw e;
  }
}

export function getState(): AppState {
  load();
  return state;
}

export function setState(update: (s: AppState) => AppState) {
  load();
  const next = update(state);
  persist(next);
  state = next;
  listeners.forEach((l) => l());
}

function subscribe(l: () => void) {
  listeners.add(l);
  return () => listeners.delete(l);
}

/** Read the app state. Renders defaults on the server and before hydration. */
export function useAppState<T>(select: (s: AppState) => T): T {
  return useSyncExternalStore(
    subscribe,
    () => select(getState()),
    () => select(DEFAULT_STATE),
  );
}

/** True once the browser store has been read (false during SSR / prerender). */
export function useHydrated() {
  return useSyncExternalStore(
    subscribe,
    () => true,
    () => false,
  );
}

// ---------- actions ----------
export const actions = {
  updateProfile(patch: Partial<Profile>) {
    setState((s) => ({ ...s, profile: { ...s.profile, ...patch } }));
  },
  login(phone: string) {
    setState((s) => ({ ...s, profile: { ...s.profile, phone, loggedIn: true } }));
  },
  logout() {
    setState((s) => ({ ...s, profile: { ...s.profile, loggedIn: false, phone: null }, premium: null }));
  },
  resetAll() {
    setState(() => DEFAULT_STATE);
  },
  buyPremium(plan: Premium["plan"], days: number) {
    const now = Date.now();
    setState((s) => ({ ...s, premium: { plan, since: now, until: now + days * 86400000 } }));
  },
  cancelPremium() {
    setState((s) => ({ ...s, premium: null }));
  },
  savePost(post: Omit<SavedPost, "id" | "createdAt">, id?: string) {
    const newId = id ?? `p_${Date.now().toString(36)}${Math.random().toString(36).slice(2, 6)}`;
    setState((s) => {
      const existing = s.posts.find((p) => p.id === newId);
      const entry: SavedPost = { ...post, id: newId, createdAt: existing?.createdAt ?? Date.now() };
      return { ...s, posts: [entry, ...s.posts.filter((p) => p.id !== newId)] };
    });
    return newId;
  },
  deletePost(id: string) {
    setState((s) => ({ ...s, posts: s.posts.filter((p) => p.id !== id) }));
  },
  toggleFavorite(templateId: string) {
    setState((s) => ({
      ...s,
      favorites: s.favorites.includes(templateId) ? s.favorites.filter((f) => f !== templateId) : [templateId, ...s.favorites],
    }));
  },
};

/** Only reads the clock when there is a plan, so prerendering (no plan) never touches it. */
export function isPremiumActive(p: Premium | null, now?: number) {
  if (!p) return false;
  return p.until > (now ?? Date.now());
}
