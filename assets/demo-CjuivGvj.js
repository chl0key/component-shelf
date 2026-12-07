var e=`import { useState } from "react";
import { ParallaxSlider, type ParallaxSliderOrientation } from "./parallax-slider";

const modes: { value: ParallaxSliderOrientation; label: string }[] = [
  { value: "portrait", label: "Portrait" },
  { value: "landscape", label: "Full image" },
];

export default function Demo() {
  const [orientation, setOrientation] = useState<ParallaxSliderOrientation>("portrait");
  return (
    <div className="flex w-full flex-col items-center gap-3">
      <div className="inline-flex rounded-md border border-border p-0.5" role="group" aria-label="Frame shape">
        {modes.map((m) => (
          <button
            key={m.value}
            type="button"
            aria-pressed={orientation === m.value}
            onClick={() => setOrientation(m.value)}
            className="rounded px-3 py-1 text-xs text-muted-foreground aria-pressed:bg-muted aria-pressed:text-foreground"
          >
            {m.label}
          </button>
        ))}
      </div>
      <ParallaxSlider orientation={orientation} />
    </div>
  );
}
`;export{e as default};