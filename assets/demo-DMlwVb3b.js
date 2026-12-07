var e=`import Floating, { FloatingElement } from "./fancy-parallax-floating";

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

const SPOTS = [
  ["top-[8%] left-[8%]", 0.5, "size-12"],
  ["top-[10%] left-[38%]", 1, "size-14"],
  ["top-[4%] left-[72%]", 2, "h-20 w-14"],
  ["top-[58%] left-[4%]", 1, "size-16"],
  ["top-[62%] left-[76%]", 2, "size-16"],
  ["top-[70%] left-[40%]", 4, "size-12"],
] as const;

export default function Demo() {
  return (
    <div className="relative flex h-[200px] w-[360px] items-center justify-center overflow-hidden rounded-xl bg-foreground">
      <p className="z-50 text-4xl italic text-background">fancy.</p>
      <Floating sensitivity={-1} className="overflow-hidden">
        {SPOTS.map(([pos, depth, size], i) => (
          <FloatingElement key={i} depth={depth} className={pos}>
            <img src={TILES[i]} alt="" className={\`\${size} object-cover\`} />
          </FloatingElement>
        ))}
      </Floating>
    </div>
  );
}
`;export{e as default};