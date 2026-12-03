import Photo from "./Photo";
import { shop } from "@/lib/data";
import type { MenuData } from "@/lib/api";
import type { Group } from "@/lib/menu";

// Two A4 pages. The same markup is what you see on screen and what the printer gets.
function Block({ g, pictures }: { g: Group; pictures?: boolean }) {
  return (
    <table className={pictures ? "pictured" : undefined}>
      <thead>
        <tr><th>{g.title}</th>{!pictures && g.sizes.map((s) => <th key={s}>{s === "Price" || s === "Add" ? "" : s}</th>)}{pictures && <th />}</tr>
      </thead>
      <tbody>
        {g.rows.map((r) => (
          <tr key={r.name}>
            <td>
              {pictures && <Photo name={r.photo!} alt="" sizes="70px" eager />}
              <span>{r.name}{r.star && " *"}</span>
            </td>
            {r.prices.map((p, i) => <td key={i}>{p ?? "–"}</td>)}
          </tr>
        ))}
      </tbody>
    </table>
  );
}

function Page({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <article className="sheetpage" aria-label={`${title} menu`}>
      <div className="sheethead">
        <img src="/logo-lit.webp" width={550} height={235} alt="Francisco’s Coffee House" />
        <h2>{title}</h2>
      </div>
      <div className="cols">{children}</div>
      <p className="sheetnote">Ask at the counter about pastries and coffee beans.</p>
      <div className="sheetfoot"><span>A Good Taste Of Palpitation</span><span>{shop.hours}</span><span>{shop.phone}</span></div>
    </article>
  );
}

export default function MenuSheets({ data: { drinks, foods } }: { data: MenuData }) {
  const d = (id: string) => <Block g={drinks.find((g) => g.id === id)!} />;
  const f = (id: string) => <Block g={foods.find((g) => g.id === id)!} pictures />;
  return (
    <>
      <Page title="Drinks">
        <div>{d("drinks")}{d("non-coffee")}{d("matcha")}{d("tea")}</div>
        <div>{d("frappe")}{d("refreshers")}{d("add-ons")}</div>
      </Page>
      <Page title="Food">
        <div>{f("rice-bowls")}{f("silog")}</div>
        <div>{f("pasta")}{f("soup-salad")}{f("snacks")}</div>
      </Page>
    </>
  );
}
