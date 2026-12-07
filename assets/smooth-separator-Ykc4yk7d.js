var e=`"use client";

// From SmoothUI (https://smoothui.dev/docs/primitives/separator), MIT. Copyright (c) 2024 Eduardo Calvo.
// Adapted for Chloe's component shelf: main file renamed to smooth-separator.tsx; code unchanged.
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

import { Separator as SeparatorPrimitive } from "@base-ui/react/separator";
import { cn } from "@/lib/utils";

export type SeparatorOrientation = "horizontal" | "vertical";

export interface SeparatorProps {
  /** Optional CSS class names */
  className?: string;
  /**
   * Purely visual divider. Hidden from assistive tech (\`role="none"\`).
   * Leave \`false\` when the line separates meaningful content groups.
   */
  decorative?: boolean;
  /** Layout direction of the line */
  orientation?: SeparatorOrientation;
}

/**
 * SmoothUI Separator — Base UI twin (default).
 * Thin 1px line; vertical separators stretch to the height of their flex row.
 */
export default function Separator({
  className,
  decorative = false,
  orientation = "horizontal",
}: SeparatorProps) {
  const a11yProps = decorative
    ? ({
        "aria-hidden": true,
        "aria-orientation": undefined,
        role: "none",
      } as const)
    : {};

  return (
    <SeparatorPrimitive
      {...a11yProps}
      className={cn(
        "shrink-0 bg-foreground/40",
        orientation === "horizontal" ? "h-px w-full" : "h-full min-h-4 w-px",
        className
      )}
      data-slot="separator"
      orientation={orientation}
    />
  );
}
`;export{e as default};