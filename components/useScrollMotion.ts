"use client";
import { useEffect } from "react";

// Writes scroll positions into CSS variables; globals.css decides what moves.
//   --p  0 to 1 as an element comes up from the bottom of the screen
//   --y  -1 to 1, how far its middle is from the middle of the screen (parallax)
// Nothing is written for people who ask for reduced motion, so they see the finished layout.
export function useScrollMotion() {
  useEffect(() => {
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const root = document.documentElement;
    const items = Array.from(document.querySelectorAll<HTMLElement>("[data-scroll]"));
    let frame = 0;
    const clamp = (v: number, low: number) => Math.max(low, Math.min(1, v));
    const update = () => {
      frame = 0;
      const h = innerHeight;
      // Near the end of the page there is no more room to scroll, so finish the animations.
      const left = root.scrollHeight - h - scrollY;
      root.style.setProperty("--top", clamp(scrollY / 600, 0).toFixed(3));
      for (const el of items) {
        const r = el.getBoundingClientRect();
        const travel = Math.min(h * 0.55, r.height * 0.5 + h * 0.2);
        const p = Math.max((h - r.top) / travel, r.top < h ? 1 - left / (h * 0.35) : 0);
        el.style.setProperty("--p", clamp(p, 0).toFixed(3));
        el.style.setProperty("--y", clamp((r.top + r.height / 2 - h / 2) / h, -1).toFixed(3));
      }
    };
    const queue = () => { frame ||= requestAnimationFrame(update); };
    update();
    addEventListener("scroll", queue, { passive: true });
    addEventListener("resize", queue);
    return () => {
      cancelAnimationFrame(frame);
      removeEventListener("scroll", queue);
      removeEventListener("resize", queue);
      root.style.removeProperty("--top");
    };
  }, []);
}
