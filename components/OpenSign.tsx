import { shop } from "@/lib/data";

// A lit neon sign when the café is open. It reads its state from the shop data.
export default function OpenSign() {
  const open = shop.alwaysOpen;
  return (
    <p className="neon" data-open={open} role="status">
      <b>{open ? "Open" : "Closed"}</b>
      <span>{open ? "24 hours" : "See hours"}</span>
    </p>
  );
}
