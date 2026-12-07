var e=`"use client";

// From SmoothUI (https://github.com/educlopez/smoothui/blob/main/apps/docs/examples/svg-draw-on-scroll.tsx), MIT. Copyright (c) 2024 Eduardo Calvo.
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

import SvgDrawOnScroll from "./smooth-svg-draw-on-scroll";
import { ArrowDown } from "lucide-react";
import { useRef } from "react";

const SIGNATURE_PATH =
  "M5,60 C20,10 35,90 50,50 C65,10 75,90 95,55 C105,40 110,60 95,60";

function SvgDrawOnScrollDemo() {
  const scrollRef = useRef<HTMLDivElement>(null);

  return (
    <div className="relative w-full overflow-hidden rounded-2xl border border-foreground/12 bg-background">
      <div
        // \`relative\` is load-bearing: Motion walks \`offsetParent\` from the
        // target up to the scroll container, so the container has to be one.
        // Without it the offsets are shifted by the panel's distance down the
        // document and the range no longer matches what you see.
        className="relative h-[500px] overflow-y-auto overscroll-contain"
        ref={scrollRef}
      >
        {/* Lead-in sized so the stroke is still at zero when the panel is at
            rest, and tall enough that the whole ["start 0.9", "end 0.6"] range
            fits inside the available scroll — the line now finishes drawing
            while the artwork is still mid-panel, not on its way out. */}
        <div className="flex h-[420px] items-end justify-center px-6 pb-6" />

        <div className="px-6">
          <SvgDrawOnScroll
            className="h-44 w-full text-[var(--color-brand,oklch(0.72_0.2_352.53))]"
            container={scrollRef}
            marker={
              <span className="block size-3.5 rounded-full bg-[var(--color-brand,oklch(0.72_0.2_352.53))] shadow-black/20 shadow-md ring-2 ring-background" />
            }
            path={SIGNATURE_PATH}
            strokeWidth={3}
            viewBox="0 0 110 100"
          />
        </div>

        <div className="flex h-[340px] items-start justify-center px-6 pt-10" />
      </div>

      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 h-16 bg-gradient-to-t from-background to-transparent"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-3 flex justify-center"
      >
        <span className="inline-flex items-center gap-1.5 rounded-full border border-foreground/12 bg-background/90 px-3 py-1 font-medium text-muted-foreground text-xs shadow-black/5 shadow-sm backdrop-blur">
          <ArrowDown className="size-3.5" />
          Scroll inside the panel
        </span>
      </div>
    </div>
  );
}

export default function Demo() {
  return (
    <div className="smooth-scope flex w-full items-center justify-center">
      <SvgDrawOnScrollDemo />
    </div>
  );
}
`;export{e as default};