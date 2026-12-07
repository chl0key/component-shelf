var e=`"use client";
// From interior.dev (https://github.com/ddoemonn/interior/blob/main/lib/demos/number-stepper-demo.tsx), MIT. Copyright (c) 2026 ozzy.
// Adapted for Chloe's component shelf: default-export Demo, local import, site ink and hairline colours swapped for shelf theme tokens.

import { useState } from "react";
import { NumberStepper } from "./number-stepper";

export default function Demo() {
  const [seats, setSeats] = useState(4);

  return (
    <div className="mx-auto flex w-full max-w-[320px] items-center justify-between gap-4">
      <span className="min-w-0">
        <span className="block text-[13.5px] font-medium text-foreground">Seats</span>
        <span className="block text-[12.5px] tabular-nums text-muted-foreground">
          \${(seats * 12).toLocaleString("en-US")} a month · 1 to 12
        </span>
      </span>
      <NumberStepper label="Seats" value={seats} onValueChange={setSeats} min={1} max={12} />
    </div>
  );
}
`;export{e as default};