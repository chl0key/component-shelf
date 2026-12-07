var e=`import { Home, Layers, Settings, Sparkles } from "lucide-react";
import { useRef, useState } from "react";
import FloatingNavbar, { type FloatingNavbarItem } from "./smooth-floating-navbar";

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

const NAV_ITEMS: FloatingNavbarItem[] = [
  { icon: <Home className="size-4" />, id: "home", label: "Home" },
  { icon: <Layers className="size-4" />, id: "features", label: "Features" },
  { icon: <Sparkles className="size-4" />, id: "pricing", label: "Pricing" },
  { icon: <Settings className="size-4" />, id: "settings", label: "Settings" },
];

export default function Demo() {
  const scrollRef = useRef<HTMLDivElement>(null);
  const [activeId, setActiveId] = useState("home");
  return (
    <div className="smooth-scope w-[360px]">
      <div className="relative h-72 overflow-hidden rounded-2xl border border-foreground/10 bg-muted/30">
        <FloatingNavbar
          activeId={activeId}
          containerRef={scrollRef}
          items={NAV_ITEMS}
          onActiveChange={(id) => {
            setActiveId(id);
            const scroll = scrollRef.current;
            const index = NAV_ITEMS.findIndex((item) => item.id === id);
            const target = scroll?.querySelectorAll<HTMLElement>("[data-nav-photo]")[index];
            if (target) scroll?.scrollTo({ top: Math.max(0, target.offsetTop - 80) });
          }}
        />
        <div className="relative h-full overflow-y-auto" ref={scrollRef}>
          <div className="flex flex-col gap-4 px-5 pt-20 pb-10">
            {PALETTE.slice(0, 4).map(([a, b], i) => (
              <img alt={\`Gradient tile \${i + 1}\`} className="block aspect-[16/8] w-full rounded-xl object-cover" data-nav-photo="" key={a} src={tile(a, b, 320, 160)} />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
`;export{e as default};