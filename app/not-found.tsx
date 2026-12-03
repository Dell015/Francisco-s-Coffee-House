import Link from "next/link";

export default function NotFound() {
  return (
    <div className="column lost">
      <img className="in-dim" src="/mascot-dim.webp" width={600} height={400} alt="The Francisco’s coffee cup mascot" />
      <img className="in-lit" src="/mascot-lit.webp" width={600} height={400} alt="The Francisco’s coffee cup mascot" />
      <h1>This page isn’t here.</h1>
      <p className="buttons"><Link className="btn solid" href="/menu">Go to the menu</Link><Link className="btn" href="/">Back home</Link></p>
    </div>
  );
}
