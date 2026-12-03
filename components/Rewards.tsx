"use client";
import { useScrollMotion } from "./useScrollMotion";
import { loyaltyRules, shop } from "@/lib/data";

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
            <img src="/logo.webp" width={550} height={235} alt="" />
            <p>Loyalty card</p>
          </div>
        </div>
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
