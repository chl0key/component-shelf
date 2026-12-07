var e=`import { useState } from "react";
import Transition from "./smooth-shader-reveal-planetary-transition";

const tile = (a: string, b: string) =>
  \`data:image/svg+xml;utf8,\${encodeURIComponent(\`<svg xmlns="http://www.w3.org/2000/svg" width="320" height="200"><defs><linearGradient id="g" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="\${a}"/><stop offset="1" stop-color="\${b}"/></linearGradient></defs><rect width="320" height="200" fill="url(#g)"/><circle cx="230" cy="70" r="38" fill="white" fill-opacity="0.35"/><path d="M0 200 L110 110 L190 170 L250 125 L320 180 L320 200 Z" fill="black" fill-opacity="0.18"/></svg>\`)}\`;
const TILES = [tile("#f97316", "#fde68a"), tile("#0ea5e9", "#a7f3d0"), tile("#8b5cf6", "#f9a8d4")];

export default function Demo() {
  const [index, setIndex] = useState(0);
  return (
    <div className="smooth-scope flex w-[320px] flex-col items-center gap-3">
      <Transition className="w-full overflow-hidden rounded-xl bg-muted" transitionKey={index}>
        <img alt={\`Gradient tile \${(index % TILES.length) + 1}\`} className="block aspect-[16/10] w-full object-cover" src={TILES[index % TILES.length]} />
      </Transition>
      <button
        className="rounded-full border border-border px-3 py-1 text-xs text-foreground hover:bg-muted"
        onClick={() => setIndex((value) => value + 1)}
        type="button"
      >
        Next image
      </button>
    </div>
  );
}
`;export{e as default};