var e=`import MarqueeAlongSvgPath from "./fancy-marquee-along-svg-path";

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
    <div className="h-[200px] w-[360px] overflow-hidden">
      <MarqueeAlongSvgPath
        path="M1 120 C 80 20, 160 20, 220 110 S 360 200, 440 80"
        viewBox="0 0 440 200"
        baseVelocity={8}
        slowdownOnHover
        draggable
        repeat={2}
        dragSensitivity={0.1}
        className="h-full w-full"
        responsive
        grabCursor
      >
        {TILES.map((src, i) => (
          <div key={i} className="h-full w-10 duration-300 ease-in-out hover:scale-150">
            <img src={src} alt="" draggable={false} className="h-full w-full rounded object-cover" />
          </div>
        ))}
      </MarqueeAlongSvgPath>
    </div>
  );
}
`;export{e as default};