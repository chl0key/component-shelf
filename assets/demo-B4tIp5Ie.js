var e=`"use client";

// From SmoothUI (https://github.com/educlopez/smoothui/blob/main/apps/docs/examples/parallax-layers.tsx), MIT. Copyright (c) 2024 Eduardo Calvo.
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

import ParallaxLayers, {
  type ParallaxLayer,
} from "./smooth-parallax-layers";
import { useRef } from "react";

const LAYERS: ParallaxLayer[] = [
  {
    content: (
      <svg
        aria-hidden="true"
        className="size-full overflow-visible"
        preserveAspectRatio="xMidYMid slice"
        viewBox="0 0 480 300"
      >
        <circle className="fill-[var(--color-brand,oklch(0.72_0.2_352.53))]/60" cx="338" cy="94" r="48" />
      </svg>
    ),
    depth: 0.12,
    id: "sun",
  },
  {
    content: (
      <svg
        aria-hidden="true"
        className="size-full overflow-visible"
        preserveAspectRatio="xMidYMid slice"
        viewBox="0 0 480 300"
      >
        <path
          className="fill-[var(--color-smooth-500,oklch(0.81_0_0))]"
          d="M-130 246 86 115l66 31 48-50 78 61 48-31 75 54 190 36v180h-721Z"
        />
        <path
          className="fill-[var(--color-smooth-300,oklch(0.91_0_0))]"
          d="m159 140 41-44 52 41-33-8-22-14-13 19z"
        />
      </svg>
    ),
    depth: 0.47,
    id: "mountains",
  },
  {
    content: (
      <svg
        aria-hidden="true"
        className="size-full overflow-visible"
        preserveAspectRatio="xMidYMid slice"
        viewBox="0 0 480 300"
      >
        <path
          className="fill-[var(--color-smooth-800,oklch(0.56_0_0))]"
          d="M-130 207C-34 229 10 189 59 198c61 11 93 48 157 42 72-6 137-51 195-43 46 6 103 43 190 18v190h-731Z"
        />
        <path
          className="fill-[var(--color-smooth-700,oklch(0.66_0_0))]"
          d="M-130 269C-20 283 35 240 98 242c79 3 109 38 190 37 68 0 91-37 172-36 47 1 91 24 141 23v139h-731Z"
        />
      </svg>
    ),
    depth: 1,
    id: "foothills",
  },
];

function ParallaxLayersDemo() {
  const scroll = useRef<HTMLDivElement>(null);

  return (
    <div
      aria-label="Layered landscape"
      className="smooth-focus-ring relative aspect-[16/10] w-full max-w-lg overflow-y-auto overscroll-contain rounded-xl outline-none"
      ref={scroll}
      role="region"
      // biome-ignore lint/a11y/noNoninteractiveTabindex: the scrollable region needs a keyboard entry point.
      tabIndex={0}
    >
      <ParallaxLayers
        className="sticky top-0 h-full overflow-hidden bg-[var(--color-smooth-200,oklch(0.955_0_0))]"
        container={scroll}
        direction="both"
        layers={LAYERS}
        pointerParallax
        range={32}
      />
      <div aria-hidden="true" className="h-20" />
    </div>
  );
}

export default function Demo() {
  return (
    <div className="smooth-scope flex w-full items-center justify-center">
      <ParallaxLayersDemo />
    </div>
  );
}
`;export{e as default};