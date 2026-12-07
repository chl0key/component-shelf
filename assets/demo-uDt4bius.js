var e=`"use client";

// From SmoothUI (https://github.com/educlopez/smoothui/blob/main/apps/docs/examples/fluid-hover-highlight.tsx), MIT. Copyright (c) 2024 Eduardo Calvo.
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

import FluidHoverHighlight from "./smooth-fluid-hover-highlight";
import {
  useFluidHover,
  useRegisterFluidHoverItem,
} from "../smooth-lib/use-fluid-hover";
import { useRef } from "react";

const ITEMS = ["Inbox", "Drafts", "Sent", "Archive", "Trash"];

function FluidHoverHighlightDemo() {
  const containerRef = useRef<HTMLUListElement>(null);
  const hover = useFluidHover(containerRef);

  return (
    <div className="flex w-full items-center justify-center p-8">
      <ul
        aria-label="Folders"
        className="relative w-full max-w-xs rounded-xl border border-foreground/10 bg-background p-1"
        ref={containerRef}
        {...hover.handlers}
      >
        <FluidHoverHighlight
          className="z-0 rounded-lg bg-foreground/5"
          hover={hover}
        />
        {ITEMS.map((label, index) => (
          <FluidHoverRow
            hover={hover}
            index={index}
            key={label}
            label={label}
          />
        ))}
      </ul>
    </div>
  );
}

const FluidHoverRow = ({
  hover,
  index,
  label,
}: {
  hover: ReturnType<typeof useFluidHover>;
  index: number;
  label: string;
}) => {
  const itemRef = useRef<HTMLLIElement>(null);
  useRegisterFluidHoverItem(hover.registerItem, index, itemRef);

  return (
    <li className="relative z-10" ref={itemRef}>
      <button
        className="flex w-full cursor-pointer items-center rounded-lg px-3 py-2 text-left text-sm"
        type="button"
      >
        {label}
      </button>
    </li>
  );
};

export default function Demo() {
  return (
    <div className="smooth-scope flex w-full items-center justify-center">
      <FluidHoverHighlightDemo />
    </div>
  );
}
`;export{e as default};