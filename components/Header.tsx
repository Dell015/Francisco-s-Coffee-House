"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useRef } from "react";
import { setLit, useLit } from "./lights";

const left = [["/menu", "Menu"], ["/cafe", "Our café"]];
const right = [["/rewards", "Rewards"], ["/visit", "Visit"]];

export default function Header() {
  const path = usePathname();
  const lit = useLit();
  const drawer = useRef<HTMLDialogElement>(null);
  const close = () => drawer.current?.close();
  const link = ([href, label]: string[]) => (
    <Link key={href} href={href} onClick={close} aria-current={path === href ? "page" : undefined}>{label}</Link>
  );
  // A wall switch: the knob moves, the label stays put.
  const lights = (
    <button className="lamp" role="switch" aria-checked={lit} onClick={(e) => { const b = e.currentTarget.getBoundingClientRect(); setLit(!lit, { x: b.left + b.width / 2, y: b.top + b.height / 2 }); }}>
      <i aria-hidden="true" />Lights
    </button>
  );

  return (
    <header className="top">
      <Link href="/" className="sign" onClick={close}>
        <img className="in-dim" src="/logo-dim.webp" width={550} height={235} alt="Francisco’s Coffee House, home" />
        <img className="in-lit" src="/logo-lit.webp" width={550} height={235} alt="Francisco’s Coffee House, home" />
      </Link>
      <nav className="wide left" aria-label="Main">{left.map(link)}</nav>
      <nav className="wide right" aria-label="More">{right.map(link)}{lights}</nav>
      <div className="narrow">
        {link(left[0])}
        <button className="burger" aria-label="Open navigation" aria-haspopup="dialog" onClick={() => drawer.current?.showModal()}><i /><i /></button>
      </div>
      <dialog ref={drawer} className="drawer" aria-label="Navigation">
        <button className="shut" onClick={close}>Close</button>
        <nav aria-label="All pages">{[["/", "Home"], ...left, ...right].map(link)}</nav>
        <div className="drawerfoot">{lights}<span>Open 24 hours</span></div>
      </dialog>
    </header>
  );
}
