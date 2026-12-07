var e=`import SimpleMarquee from "./fancy-simple-marquee";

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
    <div className="flex h-[200px] w-[360px] flex-col justify-center gap-3 overflow-hidden">
      <SimpleMarquee className="w-full" baseVelocity={8} repeat={4} slowdownOnHover direction="left" draggable>
        {TILES.slice(0, 3).map((src, i) => (
          <img key={i} src={src} alt="" draggable={false} className="mx-2 h-16 w-24 rounded-md object-cover" />
        ))}
      </SimpleMarquee>
      <SimpleMarquee className="w-full" baseVelocity={8} repeat={4} slowdownOnHover direction="right" draggable>
        {TILES.slice(3).map((src, i) => (
          <img key={i} src={src} alt="" draggable={false} className="mx-2 h-16 w-24 rounded-md object-cover" />
        ))}
      </SimpleMarquee>
    </div>
  );
}
`;export{e as default};