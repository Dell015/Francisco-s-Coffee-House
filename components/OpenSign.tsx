import { shop } from "@/lib/data";

// The neon sign that hangs in the café, with the opening state under it.
export default function OpenSign() {
  const open = shop.alwaysOpen;
  return (
    <figure className="neon" data-open={open}>
      <img src="/img/neon-sign.webp" width={570} height={645} alt="The café’s neon sign: This must be the place" />
      <figcaption>{open ? "Open now, all 24 hours" : "See our hours"}</figcaption>
    </figure>
  );
}
