import { loyaltyRules, shop } from "@/lib/data";

export const metadata = { title: "Rewards" };

export default function Page() {
  return (
    <div className="split rewards">
      <div>
      <h1>Sip, stamp and get rewarded.</h1>
      <p>Every transaction earns a stamp on your loyalty card. Ask for a card at the counter.</p>
      <div className="loyalty">
        <img src="/logo.webp" width={550} height={235} alt="" />
        <p><span className="stamp" aria-hidden="true"><img src="/icon.png" width={128} height={128} alt="" /></span>One transaction, one stamp.</p>
      </div>
      </div>
      <div>
      <h2>How the card works</h2>
      <ul className="rules">{loyaltyRules.map((r) => <li key={r}>{r}</li>)}</ul>
      <p><small>For the number of stamps and the rewards, ask at the counter or <a href={`tel:+63${shop.phone.replace(/\D/g, "").slice(1)}`}>call the café</a>.</small></p>
      </div>
    </div>
  );
}
