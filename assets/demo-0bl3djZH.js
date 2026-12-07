var e=`"use client";
// From interior.dev (https://github.com/ddoemonn/interior/blob/main/lib/demos/slider-detents-demo.tsx), MIT. Copyright (c) 2026 ozzy.
// Adapted for Chloe's component shelf: default-export Demo, local import, theme tokens instead of site materials.

import { useState } from "react";
import { SliderDetents } from "./slider-detents";

const PRESETS = [
  { value: 0.5, label: "0.5×" },
  { value: 1, label: "Normal" },
  { value: 1.5, label: "1.5×" },
  { value: 2, label: "2×" },
];

const speed = (v: number) => \`\${v.toFixed(2)}×\`;

export default function Demo() {
  const [value, setValue] = useState(1.35);

  return (
    <div className="grid w-full place-items-center">
      <div className="w-full max-w-[340px]">
        <SliderDetents
          label="Playback speed"
          value={value}
          onValueChange={setValue}
          min={0.25}
          max={2}
          step={0.05}
          detents={PRESETS}
          format={speed}
        />
      </div>
    </div>
  );
}
`;export{e as default};