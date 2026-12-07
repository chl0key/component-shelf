var e=`import { useState } from "react";
import { CylinderCarousel } from "./beui-cylinder-carousel";

// Upstream fills the slides with animated shaders (a package the shelf doesn't have);
// plain CSS gradients stand in here.
const SLIDES = [
  "radial-gradient(circle at 30% 30%, #b98cff, #1a1030)",
  "radial-gradient(circle at 30% 30%, #e8e8ef, #1a1a22)",
  "radial-gradient(circle at 30% 30%, #c8ff00, #3a5a00)",
  "radial-gradient(circle at 30% 30%, #6a7bff, #00114d)",
  "radial-gradient(circle at 30% 30%, #ffd1a8, #b31a57)",
  "radial-gradient(circle at 30% 30%, #e0eaff, #241d9a)",
  "radial-gradient(circle at 30% 30%, #ffe53d, #ff8247)",
  "radial-gradient(circle at 30% 30%, #ffffff, #47a6ff)",
];

export default function Demo() {
  const [variant, setVariant] = useState<"concave" | "convex">("concave");
  return (
    <div className="flex w-[380px] flex-col items-center gap-3">
      <div className="flex gap-1 rounded-full border border-border p-1" role="group" aria-label="Curve">
        {(["concave", "convex"] as const).map((v) => (
          <button
            key={v}
            type="button"
            aria-pressed={variant === v}
            onClick={() => setVariant(v)}
            className={\`rounded-full px-3 py-1 text-xs capitalize \${variant === v ? "bg-foreground text-background" : "text-muted-foreground hover:text-foreground"}\`}
          >
            {v}
          </button>
        ))}
      </div>
      <div className="w-full rounded-3xl border border-border/60 bg-muted/20 py-4 [clip-path:inset(0_round_1.5rem)]">
        <CylinderCarousel variant={variant} itemSize={140} height={190} className="w-full">
          {SLIDES.map((bg) => (
            <div key={bg} className="h-full w-full rounded-full border border-border/40" style={{ background: bg }} />
          ))}
        </CylinderCarousel>
      </div>
      <p className="text-xs text-muted-foreground">Drag, scroll or use arrow keys to roll</p>
    </div>
  );
}
`;export{e as default};