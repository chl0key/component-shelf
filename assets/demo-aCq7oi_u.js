var e=`"use client";

// From SmoothUI (https://github.com/educlopez/smoothui/blob/main/apps/docs/examples/pixel-flow-field.tsx), MIT. Copyright (c) 2024 Eduardo Calvo.
// Adapted for Chloe's component shelf: this demo is SmoothUI's docs example for the component, imports pointed at this folder, registry/smooth-lib and sibling smooth-* folders, wrapped in .smooth-scope as the default export.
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

import type { PixelFlowFieldShape } from "./smooth-pixel-flow-field";
import PixelFlowField from "./smooth-pixel-flow-field";
import SmoothButton from "../smooth-button/smooth-button";
import { useState } from "react";

const SHAPES: { label: string; value: PixelFlowFieldShape }[] = [
  { label: "Squares", value: "square" },
  { label: "Dots", value: "circle" },
  { label: "Crosses", value: "cross" },
];

function PixelFlowFieldDemo() {
  const [shape, setShape] = useState<PixelFlowFieldShape>("square");
  const [scatter, setScatter] = useState(0);

  return (
    <div className="w-full">
      <PixelFlowField
        cellSize={7}
        className="h-[460px] w-full rounded-2xl border border-foreground/10 bg-background"
        gap={3}
        pointerRadius={150}
        scatter={scatter}
        shape={shape}
        text="smooth"
      >
        <div className="flex h-full flex-col justify-between p-5">
          <div className="flex flex-wrap items-end justify-between gap-3">
            <div className="flex items-center gap-1 rounded-full border border-foreground/10 bg-background/70 p-1 backdrop-blur-sm">
              {SHAPES.map(({ label, value }) => (
                <SmoothButton
                  aria-pressed={shape === value}
                  color={shape === value ? "accent" : "neutral"}
                  key={value}
                  onClick={() => setShape(value)}
                  shape="pill"
                  size="sm"
                  variant={shape === value ? "solid" : "ghost"}
                >
                  {label}
                </SmoothButton>
              ))}
            </div>

            <SmoothButton
              onClick={() => setScatter((previous) => previous + 1)}
              shape="pill"
              size="sm"
              variant="outline"
            >
              Scatter and re-form
            </SmoothButton>
          </div>
        </div>
      </PixelFlowField>
    </div>
  );
}

export default function Demo() {
  return (
    <div className="smooth-scope flex w-full items-center justify-center">
      <PixelFlowFieldDemo />
    </div>
  );
}
`;export{e as default};