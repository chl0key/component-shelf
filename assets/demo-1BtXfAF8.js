var e=`import TiltCard from "./smooth-tilt-card";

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
  return (
    <div className="smooth-scope flex flex-wrap items-start justify-center gap-6 p-4">
      <TiltCard className="w-56 rounded-2xl border border-foreground/20 bg-background p-5" maxTilt={18} parallax scale={1.05}>
        <div className="flex flex-col gap-3">
          <div className="h-10 w-10 rounded-full bg-[var(--color-brand,oklch(0.72_0.2_352.53))]" data-tilt-depth="1" />
          <p className="text-sm font-medium text-foreground" data-tilt-depth="0.5">Parallax layers</p>
          <p className="text-xs leading-relaxed text-muted-foreground">Move your pointer over the card.</p>
        </div>
      </TiltCard>
      <TiltCard className="w-56 overflow-hidden rounded-2xl shadow-[0_22px_50px_-26px_rgb(0_0_0/0.65)]" glareOpacity={0.32} maxTilt={16} parallax perspective={800} scale={1.04}>
        <div className="relative h-36 w-full overflow-hidden">
          <img alt="Gradient tile" className="h-full w-full scale-110 object-cover" data-tilt-depth="0.18" draggable={false} src={tile(PALETTE[3][0], PALETTE[3][1], 480, 320)} />
        </div>
        <div className="absolute inset-x-0 bottom-0 p-4" data-tilt-depth="0.55">
          <p className="text-[10px] font-medium uppercase tracking-[0.16em] text-white/70">Weekend trip</p>
          <p className="text-[17px] font-semibold leading-tight text-white">Golden ridge</p>
        </div>
      </TiltCard>
    </div>
  );
}
`;export{e as default};