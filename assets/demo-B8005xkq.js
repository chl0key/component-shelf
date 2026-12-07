var e=`"use client";
// From interior.dev (https://github.com/ddoemonn/interior/blob/main/lib/demos/value-flash-demo.tsx), MIT. Copyright (c) 2026 ozzy.
// Adapted for Chloe's component shelf: default-export Demo, local import, theme tokens instead of site materials.

import { useState } from "react";
import { ValueFlash } from "./value-flash";

const STEPS = [-120, -17, +25, +140] as const;

const label = (step: number) =>
  \`\${step > 0 ? "+" : "−"}\${Math.abs(step).toLocaleString("en-US")}\`;

export default function Demo() {
  const [value, setValue] = useState(1284);

  return (
    <div className="mx-auto flex w-full max-w-[440px] flex-col items-center gap-5">
      <ValueFlash
        value={value}
        format={(n) => n.toLocaleString("en-US")}
        label="Requests per second"
        className="text-[24px]"
      />
      <div className="flex gap-1.5">
        {STEPS.map((step) => (
          <button
            key={step}
            type="button"
            onClick={() =>
              setValue((v) => Math.min(9600, Math.max(1002, v + step)))
            }
            className="border border-border bg-background shadow-xs transition-transform active:translate-y-px h-8 rounded-[6px] px-2.5 text-[12px] font-medium tabular-nums text-foreground/80 transition-colors duration-150 hover:text-foreground"
          >
            {label(step)}
          </button>
        ))}
      </div>
    </div>
  );
}
`;export{e as default};