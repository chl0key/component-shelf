var e=`import { useState } from "react";
import PixelateSvgFilter from "./fancy-pixelate-svg-filter";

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

export default function Demo() {
  const [size, setSize] = useState(8);
  return (
    <div
      className="flex h-[200px] w-[360px] flex-col items-center justify-center gap-3"
      onPointerMove={(e) => {
        const r = e.currentTarget.getBoundingClientRect();
        setSize(Math.max(1, Math.round(((e.clientX - r.left) / r.width) * 24)));
      }}
    >
      <PixelateSvgFilter id="fancy-pixelate-demo" size={size} crossLayers />
      <div className="h-28 w-40 overflow-hidden rounded-lg" style={{ filter: "url(#fancy-pixelate-demo)" }}>
        <img src={TILES[2]} alt="" className="h-full w-full object-cover" />
      </div>
      <p className="text-xs text-muted-foreground">Move left or right · size {size}px</p>
    </div>
  );
}
`;export{e as default};