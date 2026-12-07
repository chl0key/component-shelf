var e=`import ElementAlongPath, { ElementAlongPathItem } from "./fancy-element-along-svg-path";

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
    <div className="relative h-[200px] w-[360px] text-foreground">
      <ElementAlongPath
        path="M3.5002 223.998C-15 50.9992 95.8557 -60.0575 190 37.4991C259 109 274 139.999 444 139.999"
        pathId="fancy-along-path-demo"
        showPath
        viewBox="0 0 444 225"
        animationType="auto"
        className="absolute inset-0 h-full w-full"
      >
        <ElementAlongPathItem
          transition={{ duration: 3, ease: [0.757, -0.002, 0.123, 0.993], repeat: Infinity, repeatDelay: 0.6 }}
          className="pointer-events-auto absolute left-0 top-0"
        >
          <img src={TILES[0]} alt="" className="size-12 rounded-md object-cover shadow-xl" />
        </ElementAlongPathItem>
      </ElementAlongPath>
    </div>
  );
}
`;export{e as default};