"use client";
import { useSyncExternalStore } from "react";

// The lights live on <html class="lit"> so every page shares them.
const KEY = "fch-lit";
const listeners = new Set<() => void>();
const subscribe = (f: () => void) => { listeners.add(f); return () => { listeners.delete(f); }; };

export function setLit(on: boolean) {
  document.documentElement.classList.toggle("lit", on);
  try { localStorage.setItem(KEY, on ? "1" : "0"); } catch {}
  listeners.forEach((f) => f());
}

export const useLit = () => useSyncExternalStore(subscribe, () => document.documentElement.classList.contains("lit"), () => false);
