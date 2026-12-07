var e=`import { useState } from "react";
import PagePreloader, { PAGE_PRELOADER_VARIANTS, type PagePreloaderVariant } from "./smooth-page-preloader";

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
  const [variant, setVariant] = useState<PagePreloaderVariant>("curtain");
  const [run, setRun] = useState(0);
  return (
    <div className="smooth-scope flex w-[340px] flex-col gap-3">
      <div className="relative isolate aspect-[16/10] w-full overflow-hidden rounded-xl bg-muted">
        <img alt="Gradient tile" className="absolute inset-0 h-full w-full object-cover" src={tile(PALETTE[0][0], PALETTE[0][1], 640, 400)} />
        <PagePreloader container duration={1400} key={\`\${variant}-\${run}\`} variant={variant} words={["Fieldwork", "Journal"]} />
      </div>
      <div className="flex flex-wrap justify-center gap-2">
        {PAGE_PRELOADER_VARIANTS.map((value) => (
          <button
            aria-pressed={variant === value}
            className="rounded-full border border-border px-3 py-1 text-xs capitalize text-foreground hover:bg-muted aria-pressed:bg-muted"
            key={value}
            onClick={() => {
              setVariant(value);
              setRun((id) => id + 1);
            }}
            type="button"
          >
            {value}
          </button>
        ))}
      </div>
    </div>
  );
}
`;export{e as default};