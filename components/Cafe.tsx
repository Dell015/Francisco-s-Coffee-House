"use client";
import { useState } from "react";
import Photo from "./Photo";
import { useLit } from "./lights";
import { sampleNotes, secretNote } from "@/lib/data";

const tabs = {
  "The room": [["tagline-and-table", "A Good Taste Of Palpitation"], ["bicycle-lounge", "Under the bicycle"], ["espresso-counter", "The espresso counter"]],
  "Behind the counter": [["baristas-at-counter", "At the counter"], ["message-board", "The board"], ["shelves-with-vases", "The shelves"]],
  Halloween: [["halloween-group", "The crew"], ["halloween-sofa", "On the sofa"], ["halloween-bicycle", "By the bicycle"], ["halloween-door", "At the door"], ["halloween-balcony", "On the balcony"], ["halloween-logo-wall", "The logo wall"]],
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
      <div className="gallery">
        {tabs[tab].map(([name, caption]) => (
          <figure key={name}><Photo name={name} alt={caption} sizes="(max-width: 700px) 45vw, 220px" /><figcaption>{caption}</figcaption></figure>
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
