var e=`import { useState } from "react";
import TimeMachineStack from "./smooth-time-machine-stack";

const tile = (a: string, b: string) =>
  \`data:image/svg+xml;utf8,\${encodeURIComponent(\`<svg xmlns="http://www.w3.org/2000/svg" width="480" height="300"><defs><linearGradient id="g" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="\${a}"/><stop offset="1" stop-color="\${b}"/></linearGradient></defs><rect width="480" height="300" fill="url(#g)"/><circle cx="350" cy="90" r="46" fill="white" fill-opacity="0.35"/></svg>\`)}\`;

const ITEMS = [
  ["#f97316", "#fde68a"],
  ["#0ea5e9", "#a7f3d0"],
  ["#8b5cf6", "#f9a8d4"],
  ["#14b8a6", "#1e3a8a"],
].map(([a, b], i) => ({
  content: <img alt={\`Gradient tile \${i + 1}\`} className="h-full w-full select-none object-cover" draggable={false} src={tile(a, b)} />,
  id: \`tile-\${i}\`,
}));

export default function Demo() {
  const [index, setIndex] = useState(0);
  return (
    <div className="smooth-scope flex h-72 w-[340px] flex-col justify-center">
      <TimeMachineStack className="min-h-0 flex-1" index={index} items={ITEMS} onIndexChange={setIndex} />
    </div>
  );
}
`;export{e as default};