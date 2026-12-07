var e=`import { useRef } from "react";
import ScrollImageReveal from "./smooth-scroll-image-reveal";

const tile = (a: string, b: string, w = 320, h = 200) =>
  \`data:image/svg+xml;utf8,\${encodeURIComponent(\`<svg xmlns="http://www.w3.org/2000/svg" width="\${w}" height="\${h}"><defs><linearGradient id="g" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="\${a}"/><stop offset="1" stop-color="\${b}"/></linearGradient></defs><rect width="\${w}" height="\${h}" fill="url(#g)"/><circle cx="\${w * 0.7}" cy="\${h * 0.35}" r="\${Math.min(w, h) * 0.18}" fill="white" fill-opacity="0.35"/></svg>\`)}\`;
const PALETTE = [
  ["#f97316", "#fde68a"],
  ["#0ea5e9", "#a7f3d0"],
  ["#8b5cf6", "#f9a8d4"],
  ["#14b8a6", "#1e3a8a"],
  ["#ef4444", "#fcd34d"],
  ["#22c55e", "#0f766e"],
  ["#6366f1", "#c7d2fe"],
  ["#db2777", "#fbcfe8"],
];

export default function Demo() {
  const scroll = useRef<HTMLDivElement>(null);
  return (
    <div className="smooth-scope w-[340px]">
      <div aria-label="Photo reveal, scroll inside" className="relative h-64 overflow-y-auto overscroll-contain rounded-xl border border-border" ref={scroll} role="region" tabIndex={0}>
        <p className="px-4 pt-4 text-xs text-muted-foreground">Scroll down inside this box</p>
        <div aria-hidden="true" className="h-24" />
        <ScrollImageReveal
          alt="Gradient tile"
          className="h-48 w-full"
          container={scroll}
          mask="circle"
          offset={["start 0.8", "end 0.75"]}
          parallax={18}
          src={tile(PALETTE[1][0], PALETTE[1][1], 640, 400)}
        />
        <div aria-hidden="true" className="h-36" />
      </div>
    </div>
  );
}
`;export{e as default};