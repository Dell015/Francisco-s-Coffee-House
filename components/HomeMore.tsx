"use client";
import { Fragment, useEffect, useState } from "react";
import Link from "next/link";
import Posters from "./Posters";
import { useScrollMotion } from "./useScrollMotion";
import Photo from "./Photo";
import { shop } from "@/lib/data";

const manilaTime = () => new Intl.DateTimeFormat("en-US", { timeZone: "Asia/Manila", hour: "numeric", minute: "2-digit" }).format(new Date());

// Each word gets its place in the sentence, so they light up in reading order while you scroll.
const words = (text: string, from: number) =>
  text.split(" ").map((w, i) => <Fragment key={w}>{i > 0 && " "}<span className="word" style={{ "--i": from + i } as React.CSSProperties}>{w}</span></Fragment>);

export default function HomeMore() {
  const [time, setTime] = useState("");
  useScrollMotion();
  useEffect(() => {
    const tick = () => setTime(manilaTime());
    tick();
    const t = setInterval(tick, 15000);
    return () => clearInterval(t);
  }, []);

  return (
    <>
      <Posters />

      {/* One sentence, one button: all three cravings lead to the same menu. */}
      <section className="band craving" aria-label="Menu" data-scroll>
        <p>
          {words("Need a sip", 0)} <Photo name="iced-matcha" alt="" sizes="120px" /> {words("something sweet", 3)} <Photo name="purple-croissant" alt="" sizes="120px" /> {words("or are you properly hungry", 5)} <Photo name="cutlet-bowl" alt="" sizes="120px" />?
        </p>
        <Link className="btn solid" href="/menu">Open the menu</Link>
      </section>

      <section className="band about" aria-labelledby="about-title" data-scroll>
        <div>
          <h2 id="about-title">A coffee house that keeps your hours.</h2>
          <p>Francisco’s is in Annafunan East, Tuguegarao City. There’s coffee and matcha, croissants and cakes, rice meals and silog, and beans to take home.</p>
          <p>A bicycle hangs on the stone wall, and the board by the counter is full of notes people left behind.</p>
          <p className="buttons"><Link className="btn" href="/cafe">Look around</Link><Link className="btn" href="/rewards">Loyalty card</Link></p>
        </div>
        <figure className="print one"><Photo name="tagline-and-table" alt="A table for two under the lit words A Good Taste Of Palpitation" sizes="(max-width: 860px) 45vw, 260px" /></figure>
        <figure className="print two"><Photo name="message-board" alt="A cork board covered in handwritten notes" sizes="(max-width: 860px) 45vw, 240px" /></figure>
      </section>

      <section className="band always" aria-labelledby="always-title" data-scroll>
        <figure className="print"><Photo name="open-24-banner" alt="The banner outside the café reading Open 24 Hrs" sizes="(max-width: 860px) 80vw, 320px" /></figure>
        <div>
          <h2 id="always-title">The light’s on.</h2>
          <p className="now">{time || " "}</p>
          <p>That’s the time in Tuguegarao, and we’re open. Day or night, every day.</p>
          <p>{shop.address}</p>
          <p className="buttons">
            <a className="btn solid" href={shop.mapUrl} target="_blank" rel="noreferrer">Get directions</a>
            <a className="btn" href={`tel:+63${shop.phone.replace(/\D/g, "").slice(1)}`}>Call {shop.phone}</a>
          </p>
        </div>
      </section>
    </>
  );
}
