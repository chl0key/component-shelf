var e=`"use client";
// From interior.dev (https://github.com/ddoemonn/interior/blob/main/lib/demos/quota-ring-demo.tsx), MIT. Copyright (c) 2026 ozzy.
// Adapted for Chloe's component shelf: default-export Demo, local import, site ink and hairline colours swapped for shelf theme tokens.

import { useState } from "react";
import { QuotaRing } from "./quota-ring";

const LEVELS = [12, 46, 78, 96] as const;

export default function Demo() {
  const [used, setUsed] = useState(46);

  return (
    <div className="mx-auto flex w-full max-w-[360px] flex-col items-center gap-6">
      <QuotaRing value={used} max={100} label="Storage" unit="GB" />
      <div className="flex gap-1.5">
        {LEVELS.map((level) => (
          <button
            key={level}
            type="button"
            onClick={() => setUsed(level)}
            aria-pressed={used === level}
            className="mat-cap press h-8 rounded-[9px] px-2.5 text-[12.5px] font-medium tabular-nums text-muted-foreground transition-colors duration-150 hover:text-foreground aria-pressed:text-foreground"
          >
            {level} GB
          </button>
        ))}
      </div>
    </div>
  );
}
`;export{e as default};