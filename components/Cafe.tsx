"use client";
import { useRef, useState } from "react";
import Photo from "./Photo";
import { useLit } from "./lights";
import { useScrollMotion } from "./useScrollMotion";
import { secretNote } from "@/lib/data";

const tabs = {
  "The room": [["tagline-and-table", "A Good Taste Of Palpitation", "A small round table and chairs under the lit words A Good Taste Of Palpitation"], ["bicycle-lounge", "Under the bicycle", "Sofas and a long wooden table below a bicycle mounted on a stone wall"], ["espresso-counter", "The espresso counter", "Espresso machine, grinder and pastry case under two caged hanging lamps"]],
  "The counter": [["baristas-at-counter", "At the counter", "Two smiling baristas in aprons serving two takeaway cups at the counter"], ["shelves-with-vases", "The shelves", "Black wall shelves with plants, jugs and jars of coffee beans"], ["lantern-and-beans", "Lantern and beans", "A lantern beside coffee beans on a table"]],
  Halloween: [["halloween-group", "The crew", "Crew in aprons posing with carved paper bags over their heads"], ["halloween-sofa", "On the sofa", "Two crew members in paper bag masks posing by the sofa under the tagline"], ["halloween-bicycle", "By the bicycle", "Two crew members in paper bag masks below the wall bicycle"], ["halloween-door", "At the door", "A crew member in a paper bag mask peeking around the front door"], ["halloween-balcony", "On the balcony", "Black and white view of masked crew on the balcony beside an Open 24 Hrs banner"], ["halloween-logo-wall", "The logo wall", "Black and white photo of masked crew in front of the Francisco’s Coffee House sign"]],
};
type Tab = keyof typeof tabs;
const names = Object.keys(tabs) as Tab[];

export default function Cafe() {
  const [tab, setTab] = useState<Tab>("The room");
  const [at, setAt] = useState(0);
  const viewer = useRef<HTMLDialogElement>(null);
  const start = useRef(0);
  const lit = useLit();
  const photos = tabs[tab];
  const [name, caption, alt] = photos[at] ?? photos[0];
  const step = (by: number) => setAt((i) => (i + by + photos.length) % photos.length);
  useScrollMotion();

  return (
    <div className="column cafe">
      <h1>Our café</h1>
      <div className="segment" role="group" aria-label="Photo sets" style={{ "--at": names.indexOf(tab), "--n": names.length } as React.CSSProperties}>
        {names.map((t) => <button key={t} type="button" aria-pressed={t === tab} onClick={() => { setTab(t); setAt(0); }}>{t}</button>)}
      </div>

      <div className="wall" key={tab}>
        {photos.map(([n, c, a], i) => (
          <figure key={n} style={{ "--i": i } as React.CSSProperties}>
            <button type="button" aria-label={`Enlarge: ${c}`} onClick={() => { setAt(i); viewer.current?.showModal(); }}>
              <Photo name={n} alt={a} sizes="(max-width: 700px) 100vw, 520px" eager={i === 0} />
            </button>
          </figure>
        ))}
      </div>

      <section className="notes" aria-labelledby="notes-title" data-scroll>
        <div className="frame"><Photo name="message-board" alt="The café’s cork board, covered in handwritten notes from customers" sizes="(max-width: 700px) 100vw, 460px" /></div>
        <div>
          <h2 id="notes-title">Leave a note</h2>
          <p>The board by the counter is full of notes people have pinned up. Add yours next time you’re in.</p>
          {lit && (
            <div className="found">
              <img src="/mascot-lit.webp" width={600} height={400} alt="" />
              <p><b>You found one.</b> {secretNote}</p>
            </div>
          )}
        </div>
      </section>

      <dialog ref={viewer} className="viewer" aria-label={caption} onClick={(e) => e.target === e.currentTarget && viewer.current?.close()}
        onKeyDown={(e) => { if (e.key === "ArrowRight") step(1); if (e.key === "ArrowLeft") step(-1); }}>
        <div onPointerDown={(e) => { start.current = e.clientX; }} onPointerUp={(e) => { const d = e.clientX - start.current; if (Math.abs(d) > 40) step(d < 0 ? 1 : -1); }}>
          <Photo key={name} name={name} alt={alt} sizes="90vw" eager />
        </div>
        <p aria-live="polite">{caption}</p>
        <div className="turn">
          <button type="button" className="prev" aria-label="Previous photo" onClick={() => step(-1)} />
          <button type="button" className="switch" onClick={() => viewer.current?.close()}>Close</button>
          <button type="button" className="next" aria-label="Next photo" onClick={() => step(1)} />
        </div>
      </dialog>
    </div>
  );
}
