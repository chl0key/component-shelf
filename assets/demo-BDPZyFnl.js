var e=`import { useState } from "react";
import { AspectRatio, AspectRatioImage } from "./beui-aspect-ratio";

// Local placeholder picture (an SVG drawn in code), so the demo needs no web images.
const scene = (sky: string, hill: string, sun: string) =>
  \`data:image/svg+xml;utf8,\${encodeURIComponent(
    \`<svg xmlns="http://www.w3.org/2000/svg" width="1000" height="667" viewBox="0 0 1000 667"><defs><linearGradient id="s" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="\${sky}"/><stop offset="1" stop-color="#fef3c7"/></linearGradient></defs><rect width="1000" height="667" fill="url(#s)"/><circle cx="720" cy="230" r="80" fill="\${sun}"/><path d="M0 470 L220 300 L420 460 L640 280 L1000 480 L1000 667 L0 667Z" fill="\${hill}"/><path d="M0 560 Q500 470 1000 560 L1000 667 L0 667Z" fill="#0f172a" fill-opacity="0.35"/></svg>\`,
  )}\`;

const RATIOS = { "16:9": 16 / 9, "1:1": 1, "9:16": 9 / 16 } as const;
type Ratio = keyof typeof RATIOS;

export default function Demo() {
  const [value, setValue] = useState<Ratio>("16:9");
  return (
    <div className="flex w-[300px] flex-col items-center gap-3">
      <div className="flex gap-1 rounded-full border border-border p-1" role="group" aria-label="Aspect ratio">
        {(Object.keys(RATIOS) as Ratio[]).map((r) => (
          <button
            key={r}
            type="button"
            aria-pressed={value === r}
            onClick={() => setValue(r)}
            className={\`rounded-full px-3 py-1 text-xs \${value === r ? "bg-foreground text-background" : "text-muted-foreground hover:text-foreground"}\`}
          >
            {r}
          </button>
        ))}
      </div>
      <div className="w-[180px]">
        <AspectRatio ratio={RATIOS[value]} className="bg-muted" style={{ borderRadius: 16 }}>
          <AspectRatioImage src={scene("#7dd3fc", "#166534", "#fde68a")} alt="Hills under a pale sun" width={1000} height={667} />
        </AspectRatio>
      </div>
    </div>
  );
}
`;export{e as default};