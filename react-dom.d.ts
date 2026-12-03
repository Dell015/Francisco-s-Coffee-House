// react-dom ships without types; only this one function is used.
declare module "react-dom" {
  export function flushSync<R>(fn: () => R): R;
}
