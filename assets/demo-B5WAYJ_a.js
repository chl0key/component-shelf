var e=`"use client";

// From SmoothUI (https://github.com/educlopez/smoothui/blob/main/apps/docs/examples/drawing-cursor.tsx), MIT. Copyright (c) 2024 Eduardo Calvo.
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

import DrawingCursor, {
  type DrawingCursorHandle,
} from "./smooth-drawing-cursor";
import { useRef } from "react";

const CLEAR_LABEL = "Clear";

function DrawingCursorDemo() {
  const handleRef = useRef<DrawingCursorHandle>(null);

  return (
    <div className="relative w-full max-w-2xl overflow-hidden rounded-2xl border border-foreground/10 bg-background">
      <DrawingCursor
        blend="source-over"
        className="h-80 w-full"
        color="var(--color-brand, #6366f1)"
        decay={900}
        lineWidth={4}
        ref={handleRef}
        smoothing={0.6}
        taper
      >
        <div className="flex h-80 w-full flex-col items-center justify-center gap-2 p-8 text-center" />
      </DrawingCursor>
      <button
        className="absolute right-4 bottom-4 rounded-md border border-foreground/10 bg-background px-3 py-1.5 text-xs hover:bg-muted/60"
        onClick={() => handleRef.current?.clear()}
        type="button"
      >
        {CLEAR_LABEL}
      </button>
    </div>
  );
}

export default function Demo() {
  return (
    <div className="smooth-scope flex w-full items-center justify-center">
      <DrawingCursorDemo />
    </div>
  );
}
`;export{e as default};