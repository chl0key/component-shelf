var e=`"use client";
// From svg-spinners by Utkarsh Verma (https://github.com/n3r4zzurr0/svg-spinners), via MageCDN's SVG loaders page (https://magecdn.com/tools/svg-loaders), MIT. Copyright (c) Utkarsh Verma.
// Adapted for Chloe's component shelf: SVG files bundled into one component; white/black fills switched to currentColor, fixed width/height removed, ids scoped per instance.
// The MIT License (MIT)
//
// Copyright (c) Utkarsh Verma
//
// Permission is hereby granted, free of charge, to any person obtaining a copy of
// this software and associated documentation files (the "Software"), to deal in
// the Software without restriction, including without limitation the rights to
// use, copy, modify, merge, publish, distribute, sublicense, and/or sell copies of
// the Software, and to permit persons to whom the Software is furnished to do so,
// subject to the following conditions:
//
// The above copyright notice and this permission notice shall be included in all
// copies or substantial portions of the Software.
//
// THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
// IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY, FITNESS
// FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE AUTHORS OR
// COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER LIABILITY, WHETHER
// IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM, OUT OF OR IN
// CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE SOFTWARE.

import { useId, useMemo } from "react";
import { cn } from "@/lib/utils";
import { SPINNERS } from "./svgs";

export type SvgSpinnerName = keyof typeof SPINNERS;
export const svgspinnerNames = Object.keys(SPINNERS) as SvgSpinnerName[];

type SvgSpinnerProps = {
  /** Which animation to show. */
  name?: SvgSpinnerName;
  /** Width and height in px. */
  size?: number;
  /** Accessible label, announced to screen readers. */
  label?: string;
  className?: string;
};

/** An animated SVG loading indicator. It takes its colour from the CSS \`color\` (currentColor). */
export function SvgSpinner({ name = "3-dots-bounce", size = 24, label = "Loading", className }: SvgSpinnerProps) {
  const uid = useId().replace(/:/g, "");
  const html = useMemo(() => {
    let svg: string = SPINNERS[name];
    // Scope any gradient/def ids so several instances on a page don't clash.
    svg = svg.replace(/id="([^"]+)"/g, (_m, id) => \`id="\${uid}-\${id}"\`).replace(/url\\(#([^)]+)\\)/g, (_m, id) => \`url(#\${uid}-\${id})\`);
    return svg.replace("<svg", \`<svg width="\${size}" height="\${size}" aria-hidden="true" focusable="false"\`);
  }, [name, size, uid]);
  return (
    <span
      role="status"
      aria-label={label}
      className={cn("inline-flex shrink-0 items-center justify-center text-foreground", className)}
      style={{ width: size, height: size }}
      dangerouslySetInnerHTML={{ __html: html }}
    />
  );
}
`;export{e as default};