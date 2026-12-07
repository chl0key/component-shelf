var e=`"use client";

// From SmoothUI (https://github.com/educlopez/smoothui/blob/main/apps/docs/examples/scrubber.tsx), MIT. Copyright (c) 2024 Eduardo Calvo.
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

import Scrubber from "./smooth-scrubber";
import { useState } from "react";

function ScrubberDemo() {
  const [opacity, setOpacity] = useState(0.4);
  const [scale, setScale] = useState(1.5);
  const [rotation, setRotation] = useState(45);

  return (
    <div className="flex w-full flex-col items-center gap-4">
      <div className="flex w-full max-w-[380px] flex-col gap-3">
        <Scrubber label="Opacity" onValueChange={setOpacity} value={opacity} />
        <Scrubber
          decimals={1}
          label="Scale"
          max={3}
          min={0}
          onValueChange={setScale}
          step={0.1}
          ticks={5}
          value={scale}
        />
        <Scrubber
          decimals={0}
          label="Rotation"
          max={360}
          min={0}
          onValueChange={setRotation}
          step={1}
          ticks={7}
          value={rotation}
        />
      </div>
    </div>
  );
}

export default function Demo() {
  return (
    <div className="smooth-scope flex w-full items-center justify-center">
      <ScrubberDemo />
    </div>
  );
}
`;export{e as default};