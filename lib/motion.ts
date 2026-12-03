import { flushSync } from "react-dom";

// Runs a state change as a browser View Transition. Browsers without it, and people
// who ask for reduced motion, get the change immediately.
export function transition(update: () => void) {
  if (!document.startViewTransition || matchMedia("(prefers-reduced-motion: reduce)").matches) return update();
  document.startViewTransition(() => flushSync(update));
}
