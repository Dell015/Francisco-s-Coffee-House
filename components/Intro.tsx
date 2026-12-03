"use client";
import { useEffect, useState } from "react";

// One ride-in per browser session. Skippable, and it never lasts past six seconds.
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
    const timer = setTimeout(close, mode === "still" ? 1500 : 6000);
    const key = (e: KeyboardEvent) => e.key === "Escape" && close();
    addEventListener("keydown", key);
    return () => { clearTimeout(timer); removeEventListener("keydown", key); };
  }, [mode]);

  if (mode === "off") return null;
  return (
    <div className="intro">
      {mode === "video"
        ? <video src="/bicycle.mp4" autoPlay muted playsInline onEnded={close} onError={() => setMode("still")} />
        : <img src="/bicycle.png" alt="" />}
      <button onClick={close}>Skip</button>
    </div>
  );
}
