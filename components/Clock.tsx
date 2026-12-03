"use client";
import { useEffect, useState } from "react";
import Photo from "./Photo";
import { shop } from "@/lib/data";

const manila = (o: Intl.DateTimeFormatOptions) => new Intl.DateTimeFormat("en-US", { timeZone: "Asia/Manila", ...o }).format(new Date());

export default function Clock() {
  const [now, setNow] = useState<{ time: string; day: boolean } | null>(null);
  useEffect(() => {
    const tick = () => {
      const hour = Number(manila({ hour: "numeric", hourCycle: "h23" }));
      setNow({ time: manila({ hour: "numeric", minute: "2-digit" }), day: hour >= 6 && hour < 18 });
    };
    tick();
    const t = setInterval(tick, 15000);
    return () => clearInterval(t);
  }, []);

  return (
    <div className="column visitpage">
    <div className="visit">
      <div className="clockphoto">
        {now && <Photo name={now.day ? "neon-clock-day" : "neon-clock-evening"} eager alt="Wall clock above a neon sign reading This must be the place" />}
      </div>
      <div className="where">
        <h1>Find the café</h1>
        <address>{shop.address}</address>
        <p className="time">{now?.time ?? " "}</p>
        <p>{shop.hours}, every day. The clock shows Tuguegarao time.</p>
        <p className="buttons">
          <a className="btn solid" href={shop.mapUrl} target="_blank" rel="noreferrer">Get directions</a>
          <a className="btn" href={`tel:+63${shop.phone.replace(/\D/g, "").slice(1)}`}>Call {shop.phone}</a>
          <a className="btn" href={shop.facebook} target="_blank" rel="noreferrer">Facebook page</a>
        </p>
        <p><small>On Google Maps: {shop.mapStreet}, {shop.plusCode}</small></p>
      </div>
    </div>
    <iframe className="map" title="Map showing Francisco’s Coffee House" src={shop.mapEmbed} loading="lazy" referrerPolicy="no-referrer-when-downgrade" />
    </div>
  );
}
