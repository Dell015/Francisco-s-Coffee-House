"use client";
import { useSyncExternalStore } from "react";

// The lights live on <html class="lit"> so every page shares them.
import { transition } from "@/lib/motion";

const KEY = "fch-lit";
const listeners = new Set<() => void>();
const subscribe = (f: () => void) => { listeners.add(f); return () => { listeners.delete(f); }; };

// Pass where the light comes from and the new room spreads out from that point.
export function setLit(on: boolean, from?: { x: number; y: number }) {
  const root = document.documentElement;
  root.style.setProperty("--lx", from ? `${from.x}px` : "50%");
  root.style.setProperty("--ly", from ? `${from.y}px` : "40%");
  root.classList.add("switching");
  transition(() => {
    root.classList.toggle("lit", on);
    listeners.forEach((f) => f());
  });
  try { localStorage.setItem(KEY, on ? "1" : "0"); } catch {}
  setTimeout(() => root.classList.remove("switching"), 900);
}

export const useLit = () => useSyncExternalStore(subscribe, () => document.documentElement.classList.contains("lit"), () => false);
