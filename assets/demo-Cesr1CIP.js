var e=`import CoverflowCarousel, { type CoverflowCarouselItem } from "./smooth-coverflow-carousel";

const tile = (a: string, b: string) =>
  \`data:image/svg+xml;utf8,\${encodeURIComponent(\`<svg xmlns="http://www.w3.org/2000/svg" width="300" height="300"><defs><linearGradient id="g" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="\${a}"/><stop offset="1" stop-color="\${b}"/></linearGradient></defs><rect width="300" height="300" fill="url(#g)"/><circle cx="210" cy="90" r="40" fill="white" fill-opacity="0.35"/></svg>\`)}\`;

const ITEMS: CoverflowCarouselItem[] = [
  ["#f97316", "#fde68a"],
  ["#0ea5e9", "#a7f3d0"],
  ["#8b5cf6", "#f9a8d4"],
  ["#14b8a6", "#1e3a8a"],
  ["#ef4444", "#fcd34d"],
].map(([a, b], i) => ({ alt: \`Gradient tile \${i + 1}\`, id: \`tile-\${i}\`, image: tile(a, b) }));

export default function Demo() {
  return (
    <div className="smooth-scope w-[360px] py-4">
      <CoverflowCarousel autoplay autoplayDelay={4000} items={ITEMS} loop />
    </div>
  );
}
`;export{e as default};