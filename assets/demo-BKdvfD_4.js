var e=`import CursorImageTrail from "./smooth-cursor-image-trail";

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

const IMAGES = PALETTE.slice(0, 4).map(([a, b], i) => ({ alt: \`Gradient tile \${i + 1}\`, src: tile(a, b, 240, 240) }));

export default function Demo() {
  return (
    <div className="smooth-scope w-[340px]">
      <CursorImageTrail
        className="flex h-56 w-full items-center justify-center rounded-2xl border border-foreground/10 bg-background"
        images={IMAGES}
      >
        <span className="text-sm text-muted-foreground">Move your pointer here</span>
      </CursorImageTrail>
    </div>
  );
}
`;export{e as default};