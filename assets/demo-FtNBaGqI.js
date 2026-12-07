var e=`import ImageTrail, { ImageTrailItem } from "./fancy-image-trail";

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
  return (
    <div className="relative h-[200px] w-[360px] overflow-hidden rounded-xl border border-border text-foreground">
      <ImageTrail
        threshold={60}
        keyframes={{ opacity: [0, 1, 1, 0], scale: [1, 1, 2] }}
        keyframesOptions={{ opacity: { duration: 2, times: [0, 0.001, 0.9, 1] }, scale: { duration: 2, times: [0, 0.8, 1] } }}
        repeatChildren={1}
      >
        {[...TILES, ...TILES].map((src, i) => (
          <ImageTrailItem key={i}>
            <img src={src} alt="" className="size-16 object-cover" />
          </ImageTrailItem>
        ))}
      </ImageTrail>
      <p className="pointer-events-none absolute left-1/2 top-1/2 z-[100] -translate-x-1/2 -translate-y-1/2 text-4xl">ALBUMS</p>
    </div>
  );
}
`;export{e as default};