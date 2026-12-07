var e=`import CirclingElements from "./fancy-circling-elements";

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
    <div className="grid h-[200px] w-[360px] place-items-center">
      <CirclingElements radius={70} duration={10} easing="linear" pauseOnHover>
        {TILES.map((src, i) => (
          <img key={i} src={src} alt="" className="size-12 max-w-none rounded-lg object-cover shadow-md duration-200 hover:scale-125" />
        ))}
      </CirclingElements>
    </div>
  );
}
`;export{e as default};