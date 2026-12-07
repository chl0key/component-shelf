var e=`import Float from "./fancy-float";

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
    <div className="flex h-[200px] w-[360px] flex-col items-center justify-center gap-5">
      <Float>
        <img src={TILES[2]} alt="" className="size-24 object-cover shadow-2xl" />
      </Float>
      <p className="text-sm uppercase tracking-wide text-foreground">Album of the week</p>
    </div>
  );
}
`;export{e as default};