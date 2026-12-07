var e=`"use client";

// From SmoothUI (https://github.com/educlopez/smoothui/blob/main/apps/docs/examples/liquid-metal.tsx), MIT. Copyright (c) 2024 Eduardo Calvo.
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

import LiquidMetal from "./smooth-liquid-metal";
import { useState } from "react";

function LiquidMetalDemo() {
  const [gold, setGold] = useState(false);

  return (
    <div className="mx-auto flex w-full max-w-sm flex-col items-center gap-3 px-4">
      <LiquidMetal
        className="h-48 w-full rounded-2xl"
        distortion={1.15}
        pointerInfluence
        speed={0.9}
        variant={gold ? "gold" : "chrome"}
      />
      <button
        aria-pressed={gold}
        className="smooth-focus-ring rounded-full bg-[var(--color-card,var(--background))] px-3 py-2 text-sm outline-none hover:bg-[var(--color-secondary,var(--muted))]"
        onClick={() => setGold((value) => !value)}
        type="button"
      >
        Gold finish
      </button>
    </div>
  );
}

export default function Demo() {
  return (
    <div className="smooth-scope flex w-full items-center justify-center">
      <LiquidMetalDemo />
    </div>
  );
}
`;export{e as default};