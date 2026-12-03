"use client";
import { useState } from "react";
import Photo from "./Photo";
import { useLit } from "./lights";
import { sampleNotes, secretNote } from "@/lib/data";

const tabs = {
  "The room": [["tagline-and-table", "A Good Taste Of Palpitation", "A small round table and chairs under the lit words A Good Taste Of Palpitation"], ["bicycle-lounge", "Under the bicycle", "Sofas and a long wooden table below a bicycle mounted on a stone wall"], ["espresso-counter", "The espresso counter", "Espresso machine, grinder and pastry case under two caged hanging lamps"]],
  "Behind the counter": [["baristas-at-counter", "At the counter", "Two smiling baristas in aprons serving two takeaway cups at the counter"], ["message-board", "The board", "A cork board covered in handwritten notes pinned by customers"], ["shelves-with-vases", "The shelves", "Black wall shelves with plants, jugs and jars of coffee beans"]],
  Halloween: [["halloween-group", "The crew", "Crew in aprons posing with carved paper bags over their heads"], ["halloween-sofa", "On the sofa", "Two crew members in paper bag masks posing by the sofa under the tagline"], ["halloween-bicycle", "By the bicycle", "Two crew members in paper bag masks below the wall bicycle"], ["halloween-door", "At the door", "A crew member in a paper bag mask peeking around the front door"], ["halloween-balcony", "On the balcony", "Black and white view of masked crew on the balcony beside an Open 24 Hrs banner"], ["halloween-logo-wall", "The logo wall", "Black and white photo of masked crew in front of the Francisco’s Coffee House sign"]],
};

export default function Cafe() {
  const [tab, setTab] = useState<keyof typeof tabs>("The room");
  const lit = useLit();
  return (
    <div className="column">
      <h1>Our café</h1>
      <div className="chips" role="group" aria-label="Photo sets">
        {(Object.keys(tabs) as (keyof typeof tabs)[]).map((t) => <button key={t} aria-pressed={t === tab} onClick={() => setTab(t)}>{t}</button>)}
      </div>
      <div className="gallery" key={tab}>
        {tabs[tab].map(([name, caption, alt]) => (
          <figure key={name}><Photo name={name} alt={alt} sizes="(max-width: 700px) 45vw, 220px" /><figcaption>{caption}</figcaption></figure>
        ))}
      </div>
      <section className="board">
        <h2>From the board</h2>
        <ul>
          {sampleNotes.map((n) => <li key={n}>{n} <small>Sample note</small></li>)}
          {lit && <li>{secretNote}</li>}
        </ul>
      </section>
    </div>
  );
}
