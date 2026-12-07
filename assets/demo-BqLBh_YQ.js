var e=`import DragElements from "./fancy-drag-elements";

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

const ROT = [-8, 6, -3, 10, -11, 4];

export default function Demo() {
  return (
    <div className="relative h-[200px] w-[360px] overflow-hidden rounded-xl bg-muted">
      <p className="pointer-events-none absolute inset-0 grid place-items-center text-lg uppercase text-muted-foreground">
        all your <span className="font-bold text-foreground">&nbsp;memories.</span>
      </p>
      <DragElements dragMomentum={false} className="p-10">
        {TILES.map((src, i) => (
          <div key={i} className="bg-white p-1.5 pb-4 shadow-xl" style={{ transform: \`rotate(\${ROT[i]}deg)\` }}>
            <img src={src} alt="" draggable={false} className="h-16 w-14 object-cover" />
          </div>
        ))}
      </DragElements>
    </div>
  );
}
`;export{e as default};