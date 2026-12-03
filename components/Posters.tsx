"use client";
import { useRef, useState } from "react";
import Link from "next/link";
import Photo from "./Photo";
import { posters } from "@/lib/data";

// The posters swipe by touch (native scroll snapping), mouse drag, or the arrow buttons.
export default function Posters() {
  const reel = useRef<HTMLDivElement>(null);
  const drag = useRef<{ x: number; left: number; from: number } | null>(null);
  const [at, setAt] = useState(0);
  const current = posters[at];

  function go(i: number) {
    const el = reel.current!;
    const slide = el.children[Math.max(0, Math.min(posters.length - 1, i))] as HTMLElement;
    const smooth = !matchMedia("(prefers-reduced-motion: reduce)").matches;
    el.scrollTo({ left: slide.offsetLeft - (el.clientWidth - slide.clientWidth) / 2, behavior: smooth ? "smooth" : "auto" });
  }

  function onScroll() {
    const el = reel.current!;
    const middle = el.scrollLeft + el.clientWidth / 2;
    const gaps = Array.from(el.children as HTMLCollectionOf<HTMLElement>, (c) => Math.abs(c.offsetLeft + c.clientWidth / 2 - middle));
    setAt(gaps.indexOf(Math.min(...gaps)));
  }

  function release(e: React.PointerEvent) {
    if (!drag.current) return;
    const { x, from } = drag.current;
    const moved = e.clientX - x;
    drag.current = null;
    reel.current!.classList.remove("dragging");
    go(Math.abs(moved) > 40 ? from - Math.sign(moved) : from);
  }

  return (
    <section className="band special" aria-labelledby="special-title" data-scroll>
      <div className="reel" ref={reel} onScroll={onScroll} tabIndex={0} role="group" aria-label="Posters, swipe to switch"
        onKeyDown={(e) => { if (e.key === "ArrowRight" || e.key === "ArrowLeft") { e.preventDefault(); go(at + (e.key === "ArrowRight" ? 1 : -1)); } }}
        onPointerDown={(e) => {
          if (e.pointerType !== "mouse") return;
          e.preventDefault();
          e.currentTarget.setPointerCapture(e.pointerId);
          e.currentTarget.classList.add("dragging");
          drag.current = { x: e.clientX, left: e.currentTarget.scrollLeft, from: at };
        }}
        onPointerMove={(e) => { if (drag.current) e.currentTarget.scrollLeft = drag.current.left - (e.clientX - drag.current.x); }}
        onPointerUp={release} onPointerCancel={release}>
        {posters.map((p, i) => (
          <figure key={p.photo} className={i === at ? "on" : undefined}>
            <Photo name={p.photo} alt={`${p.name} poster`} sizes="(max-width: 860px) 72vw, 360px" />
          </figure>
        ))}
      </div>
      <div className="about-poster">
        <div key={at} className="swap" aria-live="polite">
          <p className="kicker">{current.label}</p>
          <h2 id="special-title">{current.name}</h2>
          <p className={current.price === null ? "price unset" : "price"}>{current.price === null ? "Price to confirm" : `₱${current.price}`}</p>
        </div>
        <div className="turn">
          <button type="button" className="prev" aria-label="Previous poster" disabled={at === 0} onClick={() => go(at - 1)} />
          <span aria-hidden="true">{posters.map((p, i) => <i key={p.photo} className={i === at ? "on" : undefined} />)}</span>
          <button type="button" className="next" aria-label="Next poster" disabled={at === posters.length - 1} onClick={() => go(at + 1)} />
        </div>
        <p><Link className="btn" href="/menu">Open the menu</Link></p>
      </div>
    </section>
  );
}
