var e=`"use client";

// From SmoothUI (https://github.com/educlopez/smoothui/blob/main/apps/docs/examples/pixel-brush-canvas.tsx), MIT. Copyright (c) 2024 Eduardo Calvo.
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

import type { PixelBrushCanvasHandle } from "./smooth-pixel-brush-canvas";
import PixelBrushCanvas from "./smooth-pixel-brush-canvas";
import { useRef } from "react";

function PixelBrushCanvasDemo() {
  const canvasRef = useRef<PixelBrushCanvasHandle>(null);

  return (
    <div className="flex w-full max-w-md flex-col items-center gap-4 p-4">
      <PixelBrushCanvas
        grid
        height={16}
        pixelSize={20}
        ref={canvasRef}
        width={16}
      />
      <div className="flex gap-2">
        <button
          className="rounded-md border border-border px-3 py-1.5 font-medium text-sm hover:bg-muted"
          onClick={() => canvasRef.current?.undo()}
          type="button"
        >
          Undo
        </button>
        <button
          className="rounded-md border border-border px-3 py-1.5 font-medium text-sm hover:bg-muted"
          onClick={() => canvasRef.current?.clear()}
          type="button"
        >
          Clear
        </button>
      </div>
    </div>
  );
}

export default function Demo() {
  return (
    <div className="smooth-scope flex w-full items-center justify-center">
      <PixelBrushCanvasDemo />
    </div>
  );
}
`;export{e as default};