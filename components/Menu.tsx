"use client";
import { useEffect, useRef, useState } from "react";
import Photo from "./Photo";
import MenuSheets from "./MenuSheets";
import { categories, menu, type Item } from "@/lib/data";
import type { MenuData } from "@/lib/api";
import { transition } from "@/lib/motion";

// "cafe latte" finds "Café Latte", "non coffee" finds "Non-coffee".
const plain = (s: string) => s.normalize("NFD").replace(/\p{M}/gu, "").toLowerCase().replace(/[^a-z0-9]+/g, " ").trim();
const price = (p: number | null) => (p === null ? "Price to confirm" : `₱${p}`);
const slug = (c: string) => c.toLowerCase().replace(/[^a-z]+/g, "-");

const kinds = ["Drinks", "Food", "Desserts", "Beans"] as const;
type Kind = (typeof kinds)[number];

// Line drawings the chosen word turns into: a cup, a bowl, a slice of cake, a coffee bean.
const icons: Record<Kind, string> = {
  Drinks: "M5 10h11v5a5 5 0 0 1-5 5h-1a5 5 0 0 1-5-5zM16 11h1.5a2.5 2.5 0 0 1 0 5H16M8.5 3.5v3M12.5 3.5v3",
  Food: "M3 12h18a9 8 0 0 1-18 0zM8 21h8M8 8c0-2 2-2 2-4M13 8c0-2 2-2 2-4",
  Desserts: "M4 20v-8l16-3v11zM4 15.5l16-1.5M4 12l9-6 7 3M13 6V3",
  Beans: "M17.5 5c3 3 1.8 8.8-1.5 12s-8.500 4.5-11 1.8S3.8 10 7 7s8-4.500 10.500-2zM17.500 5c-1 5-5 4.500-6.500 7.500S9 18 5 18.800",
};

export default function Menu({ data }: { data: MenuData }) {
  const boards = [...data.drinks, ...data.foods];
  // Section ids in each of the four groups.
  const sections: Record<Kind, string[]> = {
    Drinks: data.drinks.map((g) => g.id),
    Food: data.foods.map((g) => g.id),
    Desserts: ["bakery"],
    Beans: ["coffee-beans"],
  };
  const titles = Object.fromEntries([...boards.map((g) => [g.id, g.title]), ...categories.map((c) => [slug(c), c])]);
  const [kind, setKind] = useState<Kind>("Drinks");
  const [query, setQuery] = useState("");
  const [open, setOpen] = useState<(Item & { sizes?: string }) | null>(null);
  const [shot, setShot] = useState(0);
  const [here, setHere] = useState(data.drinks[0].id);
  const [view, setView] = useState<"list" | "card">("list");
  const [close, setClose] = useState(false);
  const paper = useRef<HTMLDivElement>(null);
  const dialog = useRef<HTMLDialogElement>(null);
  const top = useRef<HTMLDivElement>(null);
  const search = useRef<HTMLInputElement>(null);
  const inPlace = useRef<HTMLElement>(null);
  const floating = useRef<HTMLElement>(null);
  const hold = useRef(0); // while a tap is scrolling the page, the line stays on what was tapped
  const [float, setFloat] = useState(false);
  const q = plain(query);
  const shown = menu.filter((i) => plain(`${i.name} ${i.category}`).includes(q));
  const found = boards.map((g) => ({ ...g, rows: g.rows.filter((r) => plain(`${r.name} ${g.title} ${g.sizes.filter((_, i) => r.prices[i] !== null).join(" ")}`).includes(q)) })).filter((g) => g.rows.length && (q || sections[kind].includes(g.id)));

  // Tracks the section being read, and shows the floating row once the words above are gone.
  useEffect(() => {
    const track = () => {
      const words = inPlace.current;
      setFloat(!!words && words.getBoundingClientRect().bottom < 0);
      if (Date.now() < hold.current) return;
      const found = [...document.querySelectorAll<HTMLElement>(".group")];
      const atEnd = innerHeight + scrollY >= document.documentElement.scrollHeight - 2 && scrollY > 0;
      const current = atEnd ? found.at(-1) : found.filter((el) => el.getBoundingClientRect().top < 140).at(-1) ?? found[0];
      if (current) setHere(current.id);
    };
    addEventListener("scroll", track, { passive: true });
    const first = setTimeout(track, 300); // arriving on /menu#section
    return () => { clearTimeout(first); removeEventListener("scroll", track); };
  }, [view, kind, q]);

  // One line slides under the current word, in both rows.
  useEffect(() => {
    const place = () => [inPlace.current, floating.current].forEach((nav) => {
      const word = nav?.querySelector<HTMLElement>("[aria-current]");
      const line = nav?.querySelector<HTMLElement>("i");
      if (!nav || !word || !line) return;
      line.style.width = `${word.offsetWidth}px`;
      line.style.translate = `${word.offsetLeft}px ${word.offsetTop + word.offsetHeight - 10}px`;
      if (nav === floating.current) {
        const row = nav.firstElementChild as HTMLElement;
        row.scrollTo({ left: word.offsetLeft - (row.clientWidth - word.offsetWidth) / 2, behavior: "smooth" });
      }
    });
    place();
    document.fonts.ready.then(place);
    addEventListener("resize", place);
    return () => removeEventListener("resize", place);
  }, [here, kind, q, view, float]);

  function go(e: React.MouseEvent, id: string) {
    e.preventDefault();
    hold.current = Date.now() + 900;
    setHere(id);
    history.replaceState(history.state, "", `#${id}`);
    document.getElementById(id)?.scrollIntoView({ behavior: matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth" });
  }
  const words = sections[kind].map((id) => <a key={id} href={`#${id}`} aria-current={here === id ? "true" : undefined} onClick={(e) => go(e, id)}>{titles[id]}</a>);
  const hasWords = !q && sections[kind].length > 1;

  // Links such as /menu#bakery open the right group first.
  useEffect(() => {
    const open = () => {
      const id = location.hash.slice(1);
      const found = kinds.find((k) => sections[k].includes(id));
      if (!found) return;
      setKind(found);
      setQuery("");
      setHere(id);
      requestAnimationFrame(() => requestAnimationFrame(() => document.getElementById(id)?.scrollIntoView()));
    };
    open();
    addEventListener("hashchange", open);
    return () => removeEventListener("hashchange", open);
    // The section lists never change while the page is open.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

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

  // Switching group starts it from its top, without losing the toolbar.
  function pick(k: Kind) {
    setKind(k);
    setQuery("");
    setHere(sections[k][0]);
    const bar = top.current;
    if (bar && bar.getBoundingClientRect().top < 0) bar.scrollIntoView();
  }

  function openCard(next: "list" | "card") {
    transition(() => {
      setView(next);
      setClose(false);
    });
    scrollTo(0, 0);
  }

  function show(i: Item & { sizes?: string }) {
    setOpen(i);
    setShot(0);
    dialog.current?.showModal();
  }

  return (
    <div className="column">
      <div className="menuhead">
        <h1>{view === "card" ? "Menu card" : "Menu"}</h1>
      </div>
      {view === "card" ? (
        <>
          <div className="cardtools">
            <button onClick={() => openCard("list")}>Back to the menu</button>
            <button aria-pressed={close} onClick={zoom}>{close ? "Show whole page" : "Look closer"}</button>
            <button onClick={() => print()}>Print or save as PDF</button>
          </div>
          <p className="cardnote"><small>This card covers drinks and kitchen food. For pastries and coffee beans, go back to the menu or ask at the counter.</small></p>
          <div className="paper" ref={paper} data-close={close || undefined} onClick={zoom}><MenuSheets data={data} /></div>
        </>
      ) : (<>
      <div ref={top} />
      <div className="toolbar">
        <div className="kinds" role="group" aria-label="Menu section" style={{ "--at": kinds.indexOf(kind) } as React.CSSProperties} data-search={q ? "" : undefined}>
          {kinds.map((k) => (
            <button key={k} type="button" aria-label={k} aria-pressed={!q && k === kind} onClick={() => pick(k)}>
              <span aria-hidden="true">{k}</span>
              <svg viewBox="0 0 24 24" aria-hidden="true"><path d={icons[k]} pathLength={1} /></svg>
            </button>
          ))}
        </div>
        <div className="find">
          <input ref={search} type="text" role="searchbox" aria-label="Search the menu" placeholder="Search the menu" value={query}
            onChange={(e) => { setQuery(e.target.value); if (top.current && top.current.getBoundingClientRect().top < 0) top.current.scrollIntoView(); }} />
          {query && <button type="button" aria-label="Clear search" onClick={() => { setQuery(""); search.current?.focus(); }} />}
        </div>
      </div>
      {hasWords && (<>
        <nav key={kind} ref={inPlace} className="subs" aria-label={`${kind} categories`}>{words}<i aria-hidden="true" /></nav>
        <nav key={`float-${kind}`} ref={floating} className="floatbar" data-show={float || undefined} inert={!float} aria-label={`${kind} categories, while scrolling`}>
          <div>{words}<i aria-hidden="true" /></div>
        </nav>
      </>)}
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
        const items = shown.filter((i) => i.category === c && (q || sections[kind].includes(slug(c))));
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
      <p className="cardlink"><button type="button" onClick={() => openCard("card")}>See the printed menu card</button></p>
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
