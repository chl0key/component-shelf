var e=`import CursorFollow from "./smooth-cursor-follow";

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

const IMAGES = [
  { id: 1, label: "Sunrise tile", src: tile(PALETTE[0][0], PALETTE[0][1], 180, 320) },
  { id: 2, label: "Ocean tile", src: tile(PALETTE[1][0], PALETTE[1][1], 180, 320) },
];

export default function Demo() {
  return (
    <div className="smooth-scope">
      <CursorFollow>
        <div className="flex flex-row items-center justify-center gap-6 py-4">
          {IMAGES.map((img) => (
            <img
              alt={img.label}
              className="aspect-[9/16] w-32 rounded-xl object-cover transition-transform duration-200 hover:scale-105"
              data-cursor-text={img.label}
              key={img.id}
              src={img.src}
              style={{ cursor: "none" }}
            />
          ))}
        </div>
      </CursorFollow>
    </div>
  );
}
`;export{e as default};