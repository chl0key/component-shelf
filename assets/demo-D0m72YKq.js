var e=`"use client";
// From interior.dev (https://github.com/ddoemonn/interior/blob/main/lib/demos/segment-meter-demo.tsx), MIT. Copyright (c) 2026 ozzy.
// Adapted for Chloe's component shelf: default-export Demo, local import, site ink and hairline colours swapped for shelf theme tokens.

import { useState } from "react";
import { SegmentMeter } from "./segment-meter";

const LEVELS = [180, 520, 760, 940] as const;

export default function Demo() {
  const [value, setValue] = useState(520);

  return (
    <div className="mx-auto flex w-full max-w-[360px] flex-col gap-5">
      <SegmentMeter value={value} max={1000} label="Build minutes" unit="min" />
      <div className="flex justify-center gap-1.5">
        {LEVELS.map((level) => (
          <button
            key={level}
            type="button"
            onClick={() => setValue(level)}
            aria-pressed={value === level}
            className="mat-cap press h-8 rounded-[9px] px-2.5 text-[12.5px] font-medium tabular-nums text-muted-foreground transition-colors duration-150 hover:text-foreground aria-pressed:text-foreground"
          >
            {level}
          </button>
        ))}
      </div>
    </div>
  );
}
`;export{e as default};