"use client";
import { useRef, useState } from "react";
import Link from "next/link";
import Photo from "./Photo";
import { setLit, useLit } from "./lights";
import { secretNote, special } from "@/lib/data";

const FULL_TURNS = 3 * 360;

export default function Bicycle() {
  const lit = useLit();
  const [power, setPower] = useState(0);
  const [angle, setAngle] = useState(0);
  const [pedalled, setPedalled] = useState(false);
  const last = useRef<number | null>(null);
  const travelled = useRef(0);
  const total = useRef(0);

  function spin(delta: number) {
    setAngle((a) => a + delta);
    if (lit) return;
    total.current = Math.min(FULL_TURNS, total.current + Math.abs(delta));
    setPower(total.current / FULL_TURNS);
    if (total.current >= FULL_TURNS) {
      total.current = 0;
      setPower(0);
      setPedalled(true);
      setLit(true);
    }
  }

  const angleOf = (e: React.PointerEvent) => {
    const b = e.currentTarget.getBoundingClientRect();
    return (Math.atan2(e.clientY - b.top - b.height / 2, e.clientX - b.left - b.width / 2) * 180) / Math.PI;
  };

  return (
    <div className="split">
      <div>
        <p className="open"><i aria-hidden="true" />Open now, 24 hours in Tuguegarao City</p>
        <h1>Come in. What’s got your heart racing?</h1>
        <ul className="cravings">
          <li><Link href="/menu#drinks"><b>I need a sip</b><span>Coffee and matcha</span></Link></li>
          <li><Link href="/menu#bakery"><b>Something sweet</b><span>Croissants, cakes, cookies</span></Link></li>
          <li><Link href="/menu#rice-bowls"><b>I’m properly hungry</b><span>Rice bowls, pasta, sandwiches</span></Link></li>
        </ul>
        <p className="tagline">A Good Taste Of Palpitation</p>
        <p className="actions"><Link className="primary" href="/menu">See the menu</Link><Link href="/rewards">Loyal customers</Link></p>
      </div>
      <div>
      <div className="room" style={{ "--power": power } as React.CSSProperties}>
        <Photo className="base" name="bicycle-wall" eager sizes="(max-width: 700px) 100vw, 560px" alt="A black basket bicycle mounted on the café’s stone wall under three spotlights" />
        <Photo className="beam" name="bicycle-wall" eager sizes="(max-width: 700px) 100vw, 560px" alt="" />
        <button className="wheel" aria-label="Spin the back wheel to turn on the lights"
          onPointerDown={(e) => { e.currentTarget.setPointerCapture(e.pointerId); last.current = angleOf(e); travelled.current = 0; }}
          onPointerMove={(e) => {
            if (last.current === null) return;
            const now = angleOf(e);
            const delta = ((now - last.current + 540) % 360) - 180;
            last.current = now;
            travelled.current += Math.abs(delta);
            spin(delta);
          }}
          onPointerUp={() => { last.current = null; }}
          onPointerCancel={() => { last.current = null; }}
          onClick={() => { if (travelled.current < 5) spin(270); travelled.current = 0; }}>
          <svg viewBox="0 0 100 100" aria-hidden="true" style={{ transform: `rotate(${angle}deg)` }}>
            <path d="M50 3A47 47 0 0 1 91 27M50 97A47 47 0 0 1 9 73M50 50L82 18M50 50L18 82" />
          </svg>
        </button>
      </div>
        <p className="hint" aria-live="polite">{lit ? (pedalled ? secretNote : "The whole room is lit.") : "Some things here still move."}</p>
        <div className="meter" aria-hidden="true"><i style={{ transform: `scaleX(${lit ? 1 : power})` }} /></div>
        <Link className="special" href="/menu#bakery">
          <Photo name={special.photo} alt="" sizes="80px" />
          <span><small>Today’s special</small><b>{special.name}</b>₱{special.price}</span>
        </Link>
      </div>
    </div>
  );
}
