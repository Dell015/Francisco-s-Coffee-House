"use client";
import { useEffect, useState } from "react";
import Photo from "./Photo";
import { useScrollMotion } from "./useScrollMotion";
import { shop } from "@/lib/data";

const manila = (o: Intl.DateTimeFormatOptions) => new Intl.DateTimeFormat("en-US", { timeZone: "Asia/Manila", ...o }).format(new Date());

export default function Clock() {
  const [now, setNow] = useState<{ time: string; day: boolean } | null>(null);
  const [live, setLive] = useState(false);
  const [copied, setCopied] = useState(false);
  async function copy() {
    try {
      await navigator.clipboard.writeText(`${shop.name}, ${shop.address}`);
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    } catch {} // no clipboard access: the address is on screen to select
  }
  useScrollMotion();
  useEffect(() => {
    const tick = () => {
      const hour = Number(manila({ hour: "numeric", hourCycle: "h23" }));
      setNow({ time: manila({ hour: "numeric", minute: "2-digit" }), day: hour >= 6 && hour < 18 });
    };
    tick();
    const t = setInterval(tick, 15000);
    return () => clearInterval(t);
  }, []);

  const phone = `tel:+63${shop.phone.replace(/\D/g, "").slice(1)}`;
  return (
    <div className="column visitpage">
      <div className="visit" data-scroll>
        <div className="where">
          <h1>Find the café</h1>
          <p className="time">{now?.time ?? "\u00a0"}</p>
          <p className="open">in Tuguegarao, and we’re {shop.alwaysOpen ? "open" : "closed"}.</p>
          <dl>
            <div><dt>Address</dt><dd>{shop.address}</dd></div>
            <div><dt>Hours</dt><dd>{shop.hours}, every day</dd></div>
            <div><dt>Phone</dt><dd><a href={phone}>{shop.phone}</a></dd></div>
          </dl>
          <p className="buttons">
            <a className="btn solid" href={shop.mapUrl} target="_blank" rel="noreferrer">Get directions</a>
            <a className="btn" href={shop.facebook} target="_blank" rel="noreferrer">Facebook page</a>
          </p>
        </div>
        <div className="clockphoto">
          {now && <Photo name={now.day ? "neon-clock-day" : "neon-clock-evening"} eager alt="Wall clock above a neon sign reading This must be the place" />}
        </div>
      </div>
      <section className="place" aria-label="Map" data-scroll>
        <div className="mapbox" data-live={live || undefined}>
          {/* Shows behind the map while it loads, or if it is blocked. */}
          <p>The map is loading. You can also use Get directions.</p>
          <iframe className="map" title="Map showing Francisco’s Coffee House" src={shop.mapEmbed} loading="lazy" referrerPolicy="no-referrer-when-downgrade" />
          {/* Touch screens only: the map stays still until asked, so swiping scrolls the page. */}
          <button type="button" className="unlock" aria-pressed={live} onClick={() => setLive(!live)}>{live ? "Done" : "Move the map"}</button>
        </div>
        <div className="pinned">
          <p><b>{shop.name}</b>{shop.address}</p>
          <p className="buttons">
            <a className="btn solid" href={shop.mapUrl} target="_blank" rel="noreferrer">Get directions</a>
            <button type="button" className="copy" onClick={copy}>{copied ? "Address copied" : "Copy address"}</button>
          </p>
        </div>
      </section>
      <p className="onmaps"><small>On Google Maps: {shop.mapStreet}, {shop.plusCode}</small></p>
    </div>
  );
}
