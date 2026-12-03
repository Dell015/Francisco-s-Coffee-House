import { loyaltyRules, shop } from "@/lib/data";

export const metadata = { title: "Rewards" };

export default function Page() {
  return (
    <div className="column">
      <h1>Sip, stamp and get rewarded.</h1>
      <p>Every transaction earns a stamp on your loyalty card. Ask for a card at the counter.</p>
      <h2 className="sub">How the card works</h2>
      <ul className="rules">{loyaltyRules.map((r) => <li key={r}>{r}</li>)}</ul>
      <p><small>For the number of stamps and the rewards, ask at the counter or <a href={`tel:+63${shop.phone.replace(/\D/g, "").slice(1)}`}>call the café</a>.</small></p>
    </div>
  );
}
