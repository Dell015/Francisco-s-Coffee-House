"use client";
import { useEffect, useState } from "react";

// One ride-in per browser session. Skippable, and it never lasts past three seconds. A tap anywhere closes it.
export default function Intro() {
  const [mode, setMode] = useState<"off" | "video" | "still">("off");
  const close = () => setMode("off");

  useEffect(() => {
    try {
      if (sessionStorage.getItem("fch-intro")) return;
      sessionStorage.setItem("fch-intro", "1");
    } catch {}
    setMode(matchMedia("(prefers-reduced-motion: reduce)").matches ? "still" : "video");
  }, []);

  useEffect(() => {
    if (mode === "off") return;
    const timer = setTimeout(close, mode === "still" ? 1500 : 3000);
    // Skip is the only control while the clip covers the page, so Tab stays on it.
    const key = (e: KeyboardEvent) => { if (e.key === "Escape") close(); if (e.key === "Tab") e.preventDefault(); };
    addEventListener("keydown", key);
    return () => { clearTimeout(timer); removeEventListener("keydown", key); };
  }, [mode]);

  if (mode === "off") return null;
  return (
    <div className="intro" onClick={close}>
      {mode === "video"
        ? <video src="/bicycle.mp4" autoPlay muted playsInline onEnded={close} onError={() => setMode("still")} />
        : <img src="/bicycle.png" alt="" />}
      <button autoFocus onClick={close}>Skip</button>
    </div>
  );
}
