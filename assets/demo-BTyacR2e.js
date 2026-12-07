var e=`import { BeforeAfterSlider } from "./beui-before-after-slider";

// Local placeholder picture (an SVG drawn in code), so the demo needs no web images.
const scene = (sky: string, hill: string, sun: string) =>
  \`data:image/svg+xml;utf8,\${encodeURIComponent(
    \`<svg xmlns="http://www.w3.org/2000/svg" width="1000" height="667" viewBox="0 0 1000 667"><defs><linearGradient id="s" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="\${sky}"/><stop offset="1" stop-color="#fef3c7"/></linearGradient></defs><rect width="1000" height="667" fill="url(#s)"/><circle cx="720" cy="230" r="80" fill="\${sun}"/><path d="M0 470 L220 300 L420 460 L640 280 L1000 480 L1000 667 L0 667Z" fill="\${hill}"/><path d="M0 560 Q500 470 1000 560 L1000 667 L0 667Z" fill="#0f172a" fill-opacity="0.35"/></svg>\`,
  )}\`;

const PHOTO = scene("#38bdf8", "#15803d", "#facc15");

export default function Demo() {
  return (
    <div className="w-[320px] min-w-0">
      <BeforeAfterSlider
        before={<img src={PHOTO} alt="Hills, unedited" draggable={false} className="h-full w-full object-cover brightness-90 contrast-75 grayscale" />}
        after={<img src={PHOTO} alt="Hills, color graded" draggable={false} className="h-full w-full object-cover" />}
      />
    </div>
  );
}
`;export{e as default};