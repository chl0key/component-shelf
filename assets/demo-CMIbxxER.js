var e=`import { useRef } from "react";
import BoxCarousel, { type BoxCarouselRef } from "./fancy-box-carousel";

const tile = (a: string, b: string) =>
  \`data:image/svg+xml;utf8,\${encodeURIComponent(\`<svg xmlns="http://www.w3.org/2000/svg" width="200" height="200"><defs><linearGradient id="g" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="\${a}"/><stop offset="1" stop-color="\${b}"/></linearGradient></defs><rect width="200" height="200" fill="url(#g)"/><circle cx="140" cy="60" r="28" fill="white" fill-opacity="0.35"/></svg>\`)}\`;
const TILES = [
  tile("#f97316", "#fde68a"),
  tile("#0ea5e9", "#a7f3d0"),
  tile("#8b5cf6", "#f9a8d4"),
  tile("#14b8a6", "#1e3a8a"),
  tile("#ef4444", "#fcd34d"),
  tile("#22c55e", "#0f766e"),
];

const ITEMS = TILES.map((src, i) => ({ id: String(i), type: "image" as const, src, alt: \`Tile \${i + 1}\` }));

export default function Demo() {
  const ref = useRef<BoxCarouselRef>(null);
  return (
    <div className="flex h-[200px] w-[360px] flex-col items-center justify-center gap-4">
      <BoxCarousel ref={ref} items={ITEMS} width={160} height={110} direction="left" enableDrag perspective={800} />
      <div className="flex gap-2">
        <button type="button" onClick={() => ref.current?.prev()} className="rounded-full border border-border px-3 py-1 text-xs text-foreground hover:bg-muted">Prev</button>
        <button type="button" onClick={() => ref.current?.next()} className="rounded-full border border-border px-3 py-1 text-xs text-foreground hover:bg-muted">Next</button>
      </div>
    </div>
  );
}
`;export{e as default};