var e=`import { useRef } from "react";

import { Parallax } from "./beui-parallax";

// Local placeholder picture (an SVG drawn in code), so the demo needs no web images.
const scene = (sky: string, hill: string, sun: string) =>
  \`data:image/svg+xml;utf8,\${encodeURIComponent(
    \`<svg xmlns="http://www.w3.org/2000/svg" width="1000" height="667" viewBox="0 0 1000 667"><defs><linearGradient id="s" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="\${sky}"/><stop offset="1" stop-color="#fef3c7"/></linearGradient></defs><rect width="1000" height="667" fill="url(#s)"/><circle cx="720" cy="230" r="80" fill="\${sun}"/><path d="M0 470 L220 300 L420 460 L640 280 L1000 480 L1000 667 L0 667Z" fill="\${hill}"/><path d="M0 560 Q500 470 1000 560 L1000 667 L0 667Z" fill="#0f172a" fill-opacity="0.35"/></svg>\`,
  )}\`;

// On a real page <Parallax> tracks the viewport. Here it's scoped to the box
// via the container prop. Scroll inside the box: the background image drifts
// against the scroll, the label and avatar drift with it at different speeds.
export default function Demo() {
  const containerRef = useRef<HTMLDivElement>(null);

  return (
    <div
      ref={containerRef}
      className="relative h-[260px] w-[340px] overflow-y-auto scrollbar-hide rounded-2xl border border-border bg-card"
    >
      <div className="flex h-40 items-center justify-center text-sm text-muted-foreground">
        Scroll down ↓
      </div>

      <div className="relative h-56 overflow-hidden">
        <Parallax
          container={containerRef}
          speed={-0.6}
          className="absolute inset-x-0 -top-1/4 h-[150%]"
        >
          <img
            src={scene("#93c5fd", "#1e3a8a", "#fef3c7")}
            alt=""
            className="size-full object-cover"
          />
        </Parallax>

        <Parallax
          container={containerRef}
          speed={0.5}
          className="absolute inset-0 grid place-items-center"
        >
          <span className="rounded-full bg-background/85 px-5 py-2 text-base font-medium text-foreground backdrop-blur">
            Parallax
          </span>
        </Parallax>

        <Parallax
          container={containerRef}
          speed={0.9}
          className="absolute bottom-4 right-4"
        >
          <img
            src={scene("#fca5a5", "#7f1d1d", "#fff")}
            alt=""
            className="size-12 rounded-full border-2 border-background object-cover shadow-lg"
          />
        </Parallax>
      </div>

      <div className="flex h-40 items-center justify-center text-sm text-muted-foreground">
        ↑ Scroll up
      </div>
    </div>
  );
}
`;export{e as default};