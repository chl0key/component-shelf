var e=`import { useState } from "react";
import { ArcPicker, type ArcPickerSide } from "./beui-arc-picker";

const SIDES = ["top", "bottom", "left", "right"] as const;

const OPTIONS = [
  { value: "first-light", label: "First light" },
  { value: "dawn", label: "Dawn" },
  { value: "daybreak", label: "Daybreak" },
  { value: "sunrise", label: "Sunrise" },
  { value: "early-morning", label: "Early morning" },
  { value: "morning", label: "Morning" },
  { value: "late-morning", label: "Late morning" },
  { value: "midday", label: "Midday" },
  { value: "noon", label: "Noon" },
  { value: "afternoon", label: "Afternoon" },
  { value: "golden-hour", label: "Golden hour" },
  { value: "sunset", label: "Sunset" },
  { value: "blue-hour", label: "Blue hour" },
  { value: "dusk", label: "Dusk" },
  { value: "twilight", label: "Twilight" },
  { value: "evening", label: "Evening" },
  { value: "nightfall", label: "Nightfall" },
  { value: "night", label: "Night" },
  { value: "late-night", label: "Late night" },
  { value: "midnight", label: "Midnight" },
  { value: "deep-night", label: "Deep night" },
  { value: "starlight", label: "Starlight" },
];

export default function Demo() {
  const [value, setValue] = useState("golden-hour");
  const [side, setSide] = useState<ArcPickerSide>("right");

  return (
    <div className="w-[380px] py-2">
      <fieldset className="flex flex-wrap items-center justify-center gap-1 px-4">
        <legend className="sr-only">Curve side</legend>
        {SIDES.map((direction) => (
          <button
            type="button"
            key={direction}
            aria-pressed={side === direction}
            onClick={() => setSide(direction)}
            className={\`rounded-full px-3 py-1 text-xs capitalize \${side === direction ? "bg-muted text-foreground" : "text-muted-foreground hover:text-foreground"}\`}
          >
            {direction}
          </button>
        ))}
      </fieldset>
      <div className="my-4 flex min-h-72 items-center">
        <ArcPicker
          options={OPTIONS}
          value={value}
          onValueChange={setValue}
          aria-label="Time of day"
          side={side}
          radius={200}
          visibleCount={7}
          itemHeight={40}
        />
      </div>
      <p className="px-6 text-center text-xs text-muted-foreground">
        Drag{" "}
        {side === "top" || side === "bottom" ? "horizontally" : "vertically"},
        scroll or use the arrow keys.
      </p>
    </div>
  );
}
`;export{e as default};