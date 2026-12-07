var e=`import { useRef, useState } from "react";
import BreakableVinyl from "./smooth-breakable-vinyl";

const COVER = \`data:image/svg+xml;utf8,\${encodeURIComponent(\`<svg xmlns="http://www.w3.org/2000/svg" width="300" height="300"><rect width="300" height="300" fill="#111827"/><circle cx="150" cy="150" r="90" fill="none" stroke="#f472b6" stroke-width="14"/><circle cx="150" cy="150" r="52" fill="none" stroke="#38bdf8" stroke-width="10"/><text x="150" y="275" fill="white" font-family="sans-serif" font-size="22" text-anchor="middle">Side A</text></svg>\`)}\`;

export default function Demo() {
  const bounds = useRef<HTMLDivElement>(null);
  const [reset, setReset] = useState(0);
  return (
    <div className="smooth-scope flex w-[340px] flex-col items-center gap-3">
      <div className="relative grid h-60 w-full place-items-center rounded-xl border border-dashed border-border" ref={bounds}>
        <BreakableVinyl alt="Demo record sleeve" boundsRef={bounds} className="w-28" cover={COVER} key={reset} turn={-8} />
      </div>
      <button className="rounded-full border border-border px-3 py-1 text-xs text-foreground hover:bg-muted" onClick={() => setReset((n) => n + 1)} type="button">
        Reset
      </button>
    </div>
  );
}
`;export{e as default};