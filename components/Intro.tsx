"use client";
import { useEffect, useRef, useState } from "react";
import { useLit } from "./lights";

// One ride-in per browser session. Skippable, and it never lasts past three seconds. A tap anywhere closes it.
export default function Intro() {
  const [mode, setMode] = useState<"off" | "moving" | "still">("off");
  const tone = useLit() ? "lit" : "dim";
  const [leaving, setLeaving] = useState(false);
  const skip = useRef<HTMLButtonElement>(null);
  // Leaving fades the cover away; the timer below removes it afterwards.
  const close = () => setLeaving(true);

  useEffect(() => {
    try {
      if (sessionStorage.getItem("fch-intro")) return;
      sessionStorage.setItem("fch-intro", "1");
    } catch {}
    setMode(matchMedia("(prefers-reduced-motion: reduce)").matches ? "still" : "moving");
  }, []);

  useEffect(() => {
    if (mode === "off") return;
    if (leaving) {
      const gone = setTimeout(() => setMode("off"), mode === "still" ? 0 : 500);
      return () => clearTimeout(gone);
    }
    const timer = setTimeout(close, mode === "still" ? 1500 : 2500);
    // Skip is the only control while the cover is up, so Tab goes to it and stays.
    const key = (e: KeyboardEvent) => { if (e.key === "Escape") close(); if (e.key === "Tab") { e.preventDefault(); skip.current?.focus(); } };
    addEventListener("keydown", key);
    return () => { clearTimeout(timer); removeEventListener("keydown", key); };
  }, [mode, leaving]);

  if (mode === "off") return null;
  return (
    <div className="intro" data-leaving={leaving || undefined} onClick={close}>
      {/* Cut-out images, not a video blended into the page: some phone browsers show blended media as a box. */}
      <img className="ride" src={`/ride-${tone}${mode === "still" ? "-still" : ""}.webp`} width={480} height={288} alt="" />
      <img className="name" src={`/logo-${tone}.webp`} width={550} height={235} alt="Francisco’s Coffee House" />
      <i aria-hidden="true" />
      <button ref={skip} onClick={close}>Skip</button>
    </div>
  );
}
