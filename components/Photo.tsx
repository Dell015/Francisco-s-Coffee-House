import manifest from "@/lib/manifest.json";

type Name = keyof typeof manifest;

export default function Photo({ name, alt, sizes = "(max-width: 700px) 100vw, 400px", eager, className }: { name: string; alt: string; sizes?: string; eager?: boolean; className?: string }) {
  const m = manifest[name as Name];
  return (
    <img className={className} alt={alt} width={m.w} height={m.h} sizes={sizes} loading={eager ? "eager" : "lazy"}
      src={`/img/${name}-${m.widths[0]}.webp`}
      srcSet={m.widths.map((w) => `/img/${name}-${w}.webp ${w}w`).join(", ")} />
  );
}
