var e=`import { useState } from "react";
import ExpandableCards, { type Card } from "./smooth-expandable-cards";

const tile = (a: string, b: string, w = 320, h = 200) =>
  \`data:image/svg+xml;utf8,\${encodeURIComponent(\`<svg xmlns="http://www.w3.org/2000/svg" width="\${w}" height="\${h}"><defs><linearGradient id="g" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="\${a}"/><stop offset="1" stop-color="\${b}"/></linearGradient></defs><rect width="\${w}" height="\${h}" fill="url(#g)"/><circle cx="\${w * 0.7}" cy="\${h * 0.35}" r="\${Math.min(w, h) * 0.18}" fill="white" fill-opacity="0.35"/></svg>\`)}\`;
const PALETTE = [
  ["#f97316", "#fde68a"],
  ["#0ea5e9", "#a7f3d0"],
  ["#8b5cf6", "#f9a8d4"],
  ["#14b8a6", "#1e3a8a"],
  ["#ef4444", "#fcd34d"],
  ["#22c55e", "#0f766e"],
  ["#6366f1", "#c7d2fe"],
  ["#db2777", "#fbcfe8"],
];

const EVENTS = [
  ["Sunrise yoga", "A relaxed outdoor yoga session with soft light and room to breathe. Bring a mat and meet the group at sunrise."],
  ["Supper club", "A slow evening around a long table. Seasonal dishes, candlelight and conversation are on the menu."],
  ["Dawn surf", "Meet by the water for an early surf. Watch the first light cross the waves before heading out together."],
  ["Open-air cinema", "An outdoor screening after sunset. Bring a light layer and enjoy a film under the night sky."],
];
const HOSTS = ["Maya Chen", "Leo Park", "Ava Ruiz", "Sam Okafor"];

const CARDS: Card[] = EVENTS.map(([title, content], i) => ({
  author: { image: tile(PALETTE[i + 4][0], PALETTE[i + 4][1], 96, 96), name: HOSTS[i], role: "Event host" },
  content,
  id: i + 1,
  image: tile(PALETTE[i][0], PALETTE[i][1], 600, 800),
  title,
}));

export default function Demo() {
  const [selected, setSelected] = useState<number | null>(null);
  return (
    <div className="smooth-scope w-full">
      <ExpandableCards cards={CARDS} onSelect={setSelected} selectedCard={selected} />
    </div>
  );
}
`;export{e as default};