"use client";
import { useEffect, useRef, useState } from "react";
import { flushSync } from "react-dom";
import Photo from "./Photo";
import MenuSheets from "./MenuSheets";
import { categories, menu, type Item } from "@/lib/data";
import type { MenuData } from "@/lib/api";
import { transition } from "@/lib/motion";

// "cafe latte" finds "Café Latte", "non coffee" finds "Non-coffee".
const plain = (s: string) => s.normalize("NFD").replace(/\p{M}/gu, "").toLowerCase().replace(/[^a-z0-9]+/g, " ").trim();
const price = (p: number | null) => (p === null ? "Price to confirm" : `₱${p}`);
const slug = (c: string) => c.toLowerCase().replace(/[^a-z]+/g, "-");

export default function Menu({ data }: { data: MenuData }) {
  const boards = [...data.drinks, ...data.foods];
  const chips = [...boards.map((g) => [g.id, g.title]), ...categories.map((c) => [slug(c), c])];
  const [query, setQuery] = useState("");
  const [open, setOpen] = useState<(Item & { sizes?: string }) | null>(null);
  const [shot, setShot] = useState(0);
  const [here, setHere] = useState(chips[0][0])
  const [view, setView] = useState<"list" | "card">("list");
  const [close, setClose] = useState(false);
  const paper = useRef<HTMLDivElement>(null);
  const dialog = useRef<HTMLDialogElement>(null);
  const q = plain(query);
  const shown = menu.filter((i) => plain(`${i.name} ${i.category}`).includes(q));
  const found = boards.map((g) => ({ ...g, rows: g.rows.filter((r) => plain(`${r.name} ${g.title} ${g.sizes.filter((_, i) => r.prices[i] !== null).join(" ")}`).includes(q)) })).filter((g) => g.rows.length);

  // The chip for the section under the bar stays highlighted while scrolling.
  useEffect(() => {
    const track = () => {
      const sections = [...document.querySelectorAll<HTMLElement>(".group")];
      const atEnd = innerHeight + scrollY >= document.documentElement.scrollHeight - 2;
      const current = atEnd ? sections.at(-1) : sections.filter((s) => s.getBoundingClientRect().top < 180).at(-1) ?? sections[0];
      if (current) setHere(current.id);
    };
    addEventListener("scroll", track, { passive: true });
    const first = setTimeout(track, 300); // arriving on /menu#section
    return () => { clearTimeout(first); removeEventListener("scroll", track); };
  }, [view]);

  // The sheets are drawn at A4 size, then scaled to the space available.
  useEffect(() => {
    const el = paper.current;
    if (!el) return;
    const fit = () => {
      const whole = Math.min(1, el.clientWidth / 794);
      el.style.setProperty("--zoom", String(close ? Math.max(1.15, whole * 1.7) : whole));
    };
    fit();
    const watch = new ResizeObserver(fit);
    watch.observe(el);
    return () => watch.disconnect();
  }, [view, close]);

  // Keep the highlighted chip visible in the sideways-scrolling bar.
  useEffect(() => {
    const bar = document.querySelector<HTMLElement>(".sticky");
    const chip = bar?.querySelector<HTMLElement>("[aria-current]");
    if (bar && chip) bar.scrollLeft = chip.offsetLeft - bar.offsetLeft - bar.clientWidth / 2 + chip.clientWidth / 2;
  }, [here]);

  // The scale is set inside the transition so the browser can animate between the two sizes.
  function zoom() {
    transition(() => {
      setClose(!close);
      const el = paper.current;
      if (el) {
        const whole = Math.min(1, el.clientWidth / 794);
        el.style.setProperty("--zoom", String(!close ? Math.max(1.15, whole * 1.7) : whole));
      }
    });
  }

  // A category tap during a search clears the search first, so the section exists to jump to.
  function jump(e: React.MouseEvent, id: string) {
    if (!query) return;
    e.preventDefault();
    flushSync(() => setQuery(""));
    history.replaceState(history.state, "", `#${id}`);
    document.getElementById(id)?.scrollIntoView();
  }

  function show(i: Item & { sizes?: string }) {
    setOpen(i);
    setShot(0);
    dialog.current?.showModal();
  }

  return (
    <div className="column">
      <div className="menuhead">
        <h1>Menu</h1>
        <div className="views" data-view={view} role="group" aria-label="Menu view">
          <button aria-pressed={view === "list"} onClick={() => transition(() => setView("list"))}>List</button>
          <button aria-pressed={view === "card"} onClick={() => transition(() => setView("card"))}>Menu card</button>
        </div>
        {view === "list" && <input type="text" role="searchbox" aria-label="Search the menu" placeholder="Search the menu" value={query} onChange={(e) => setQuery(e.target.value)} />}
      </div>
      {view === "card" ? (
        <>
          <div className="cardtools">
            <button aria-pressed={close} onClick={zoom}>{close ? "Show whole page" : "Look closer"}</button>
            <button onClick={() => print()}>Print or save as PDF</button>
          </div>
          <p className="cardnote"><small>This card covers drinks and kitchen food. For pastries and coffee beans, see the List view or ask at the counter.</small></p>
          <div className="paper" ref={paper} data-close={close || undefined} onClick={zoom}><MenuSheets data={data} /></div>
        </>
      ) : (<>
      <nav className="chips sticky" aria-label="Categories">
        {chips.map(([id, title]) => <a key={id} href={`#${id}`} onClick={(e) => jump(e, id)} aria-current={here === id ? "true" : undefined}>{title}</a>)}
      </nav>
      {shown.length === 0 && found.length === 0 && <p>Nothing matches “{query}”. Try “latte” or “silog”.</p>}
      {found.map((g) => (
        <section key={g.id} id={g.id} className="group">
          <h2>{g.title}</h2>
          <table className="list">
            <thead><tr><th><span className="sr">Item</span></th>{g.sizes.map((s) => <th key={s}>{s}</th>)}</tr></thead>
            <tbody>
              {g.rows.map((r) => {
                const label = <>{r.photo && <Photo name={r.photo} alt="" sizes="64px" />}<span>{r.name}{r.star && " *"}</span></>;
                return (
                  <tr key={r.name}>
                    <td>
                      {r.photo
                        ? <button onClick={() => show({ name: r.name, category: "Bakery", photos: [r.photo!], price: r.prices.length === 1 ? r.prices[0] : null, sizes: r.prices.length > 1 ? g.sizes.map((s, i) => r.prices[i] && `${s} ₱${r.prices[i]}`).filter(Boolean).join(", ") : undefined })}>{label}</button>
                        : label}
                    </td>
                    {r.prices.map((p, i) => <td key={i}>{p ?? "–"}</td>)}
                  </tr>
                );
              })}
            </tbody>
          </table>
        </section>
      ))}
      {categories.map((c) => {
        const items = shown.filter((i) => i.category === c);
        return items.length > 0 && (
          <section key={c} id={slug(c)} className="group">
            <h2>{c}</h2>
            <ul className="grid">
              {items.map((i) => (
                <li key={i.name}>
                  <button onClick={() => show(i)}>
                    {i.photos[0] ? <Photo name={i.photos[0]} alt="" sizes="(max-width: 700px) 45vw, 200px" /> : <span className="nophoto">Photo coming</span>}
                    <span className="itemname">{i.name}</span>
                    <small>{price(i.price)}{i.photos.length > 1 && `, ${i.photos.length} photos`}</small>
                  </button>
                </li>
              ))}
            </ul>
          </section>
        );
      })}
      </>)}
      <dialog ref={dialog} aria-label={open?.name} onClick={(e) => e.target === e.currentTarget && dialog.current?.close()}>
        {open && (
          <div className="sheet">
            {open.photos[shot] && <Photo className="big" name={open.photos[shot]} alt={open.name} eager />}
            {open.photos.length > 1 && (
              <div className="thumbs">
                {open.photos.map((p, n) => (
                  <button key={p} aria-label={`Photo ${n + 1}`} aria-pressed={n === shot} onClick={() => setShot(n)}><Photo name={p} alt="" sizes="56px" /></button>
                ))}
              </div>
            )}
            <h2>{open.name}</h2>
            {!(open.price === null && open.sizes) && <p>{price(open.price)}</p>}
            {open.sizes && <p>{open.sizes}</p>}
            {open.about && <p>{open.about}</p>}
            <p><small>Ask at the counter about today’s availability.</small></p>
            <button className="switch" onClick={() => dialog.current?.close()}>Close</button>
          </div>
        )}
      </dialog>
    </div>
  );
}
