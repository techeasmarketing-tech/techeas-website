import { useSyncExternalStore } from "react";

const KEY = "techeas-plan";
let state: string[] = [];
let loaded = false;
const subs = new Set<() => void>();

function load() {
  if (loaded || typeof window === "undefined") return;
  loaded = true;
  try { state = JSON.parse(localStorage.getItem(KEY) || "[]"); } catch { state = []; }
}
function set(next: string[]) {
  state = next;
  localStorage.setItem(KEY, JSON.stringify(state));
  subs.forEach((f) => f());
}
const EMPTY: string[] = [];

export const plan = {
  add: (slug: string) => { load(); if (!state.includes(slug)) set([...state, slug]); },
  remove: (slug: string) => { load(); set(state.filter((s) => s !== slug)); },
  clear: () => set([]),
};

export function usePlan() {
  return useSyncExternalStore(
    (cb) => { subs.add(cb); return () => subs.delete(cb); },
    () => { load(); return state; },
    () => EMPTY,
  );
}
