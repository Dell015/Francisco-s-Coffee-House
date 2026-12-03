"use client";
import { useScrollMotion } from "./useScrollMotion";
import { loyaltyRules, shop } from "@/lib/data";

// Line drawings: a cup to order, a stamp, a gift.
const steps: [string, string][] = [
  ["Order", "M5 10h11v5a5 5 0 0 1-5 5h-1a5 5 0 0 1-5-5zM16 11h1.5a2.5 2.5 0 0 1 0 5H16M8.5 3.5v3M12.5 3.5v3"],
  ["Get a stamp", "M5 20h14M5 17v-2a2 2 0 0 1 2-2h3V9.500a3.500 3.500 0 1 1 4 0V13h3a2 2 0 0 1 2 2v2z"],
  ["Redeem", "M4 10h16v4H4zM6 14v7h12v-7M12 10v11M12 10C9 10 7 8.500 7 6.800S10 4 12 10c2-6 5-5 5-3.200S15 10 12 10z"],
];

// The café's own seven guidelines, grouped by when they matter.
const groups: [string, number[]][] = [["Collecting", [0, 1, 2]], ["Redeeming", [5, 6]], ["Looking after your card", [3, 4]]];

// The card leans toward the pointer or finger, like one held in the hand.
function lean(e: React.PointerEvent<HTMLDivElement>) {
  if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  const b = e.currentTarget.getBoundingClientRect();
  e.currentTarget.style.setProperty("--rx", `${(0.5 - (e.clientY - b.top) / b.height) * 16}deg`);
  e.currentTarget.style.setProperty("--ry", `${((e.clientX - b.left) / b.width - 0.5) * 20}deg`);
}
function rest(e: React.PointerEvent<HTMLDivElement>) {
  e.currentTarget.style.removeProperty("--rx");
  e.currentTarget.style.removeProperty("--ry");
}

export default function Rewards() {
  useScrollMotion();
  return (
    <div className="column loyal">
      <header>
        <h1>Sip, stamp and get rewarded.</h1>
        <p>Every transaction earns a stamp. Ask for a card at the counter.</p>
        <div className="holder" onPointerMove={lean} onPointerLeave={rest} onPointerUp={rest} onPointerCancel={rest}>
          <div className="card">
            <img className="mark" src="/logo-dim.webp" width={550} height={235} alt="" />
            <img className="mate" src="/mascot-dim.webp" width={600} height={400} alt="" />
            <p>Loyalty card<span>A Good Taste Of Palpitation</span></p>
          </div>
        </div>
        <ol className="steps" data-scroll>
          {steps.map(([name, d], i) => (
            <li key={name} style={{ "--i": i } as React.CSSProperties}>
              <svg viewBox="0 0 24 24" aria-hidden="true"><path d={d} pathLength={1} /></svg>
              {name}
            </li>
          ))}
        </ol>
      </header>
      <div className="terms">
        {groups.map(([title, rules]) => (
          <section key={title} data-scroll>
            <h2>{title}</h2>
            <ul>{rules.map((i) => <li key={i}>{loyaltyRules[i]}</li>)}</ul>
          </section>
        ))}
        <section className="ask">
          <p>For the number of stamps and the rewards, ask at the counter.</p>
          <p className="buttons"><a className="btn" href={`tel:+63${shop.phone.replace(/\D/g, "").slice(1)}`}>Call the café</a></p>
        </section>
      </div>
    </div>
  );
}
