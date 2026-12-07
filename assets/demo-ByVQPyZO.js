var e=`"use client";

// From SmoothUI (https://github.com/educlopez/smoothui/blob/main/apps/docs/examples/magnetic-field.tsx), MIT. Copyright (c) 2024 Eduardo Calvo.
// Adapted for Chloe's component shelf: this demo is SmoothUI's docs example for the component, imports pointed at this folder, registry/smooth-lib and sibling smooth-* folders, wrapped in .smooth-scope as the default export; SmoothUI theme colour classes now read var(--color-NAME) with a light fallback, and focus-ring, overlay-surface and state-transition became smooth-* classes.
//
// Permission is hereby granted, free of charge, to any person obtaining a copy
// of this software and associated documentation files (the "Software"), to deal
// in the Software without restriction, including without limitation the rights
// to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
// copies of the Software, and to permit persons to whom the Software is
// furnished to do so, subject to the following conditions:
// The above copyright notice and this permission notice shall be included in all
// copies or substantial portions of the Software.
// THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
// IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
// FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
// AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
// LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
// OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE
// SOFTWARE.

import MagneticField, {
  type MagneticFieldMode,
} from "./smooth-magnetic-field";
import { useState } from "react";

const MODES: MagneticFieldMode[] = ["attract", "repel", "orbit"];

function MagneticFieldDemo() {
  const [mode, setMode] = useState<MagneticFieldMode>("attract");

  return (
    <div className="relative flex w-full max-w-2xl flex-col gap-6 overflow-hidden rounded-2xl border border-foreground/10 bg-background p-8">
      <div className="flex flex-wrap gap-2">
        {MODES.map((value) => (
          <button
            className={
              value === mode
                ? "rounded-md border border-[var(--color-brand,oklch(0.72_0.2_352.53))] bg-[var(--color-brand,oklch(0.72_0.2_352.53))]/10 px-3 py-1.5 text-[var(--color-brand,oklch(0.72_0.2_352.53))] text-xs capitalize"
                : "rounded-md border border-foreground/10 px-3 py-1.5 text-muted-foreground text-xs capitalize hover:bg-muted/60"
            }
            key={value}
            onClick={() => setMode(value)}
            type="button"
          >
            {value}
          </button>
        ))}
      </div>
      <MagneticField
        className="flex min-h-64 flex-wrap items-center justify-center gap-6"
        mode={mode}
        radius={140}
        rotate
        strength={0.4}
      >
        {["Design", "Motion", "Code", "Ship"].map((label) => (
          <div
            className="flex h-20 w-20 items-center justify-center rounded-2xl border border-foreground/10 bg-muted/40 font-medium text-sm"
            data-magnetic
            key={label}
          >
            {label}
          </div>
        ))}
      </MagneticField>
    </div>
  );
}

export default function Demo() {
  return (
    <div className="smooth-scope flex w-full items-center justify-center">
      <MagneticFieldDemo />
    </div>
  );
}
`;export{e as default};