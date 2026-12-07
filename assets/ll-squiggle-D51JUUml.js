var e=`"use client"

// From Looseleaf (https://kevintngo.github.io/looseleaf/#/components/squiggle), MIT. Copyright (c) 2026 Looseleaf contributors.
// Adapted for Chloe's component shelf: imports point at the ll-* folders and the shared registry/ll-lib helpers instead of @/ aliases.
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

import * as React from "react"

import { MARK_REVEAL, useMarkPhase } from "../ll-lib/hooks/use-mark-ink"
import { useInk, useMergedRef } from "../ll-lib/ink/react"
import { squiggleRecipe, type SquiggleKind } from "../ll-lib/ink/recipes/squiggle-ink"
import type { MarkPen, MarkWeight } from "../ll-lib/ink/recipes/text-marks-ink"
import { cn } from "@/lib/utils"

function Squiggle({
  kind = "wavy",
  orientation = "horizontal",
  decorative = true,
  tone = "ink",
  weight = "regular",
  animate = false,
  show = true,
  delay,
  seed,
  className,
  style,
  ref,
  ...props
}: Omit<React.ComponentProps<"div">, "children"> & {
  kind?: SquiggleKind
  orientation?: "horizontal" | "vertical"
  decorative?: boolean
  tone?: MarkPen
  weight?: MarkWeight
  animate?: boolean
  show?: boolean
  delay?: number
  seed?: string | number
}) {
  const { hostRef, hostProps, node } = useInk({ recipe: squiggleRecipe, params: { kind, orientation, tone, weight, animate }, kind: "squiggle", seed })
  const { phaseRef, phaseProps } = useMarkPhase({ animate, show })
  const ready = !!node && show
  return (
    <div
      data-slot="squiggle"
      data-kind={kind}
      data-orientation={orientation}
      role={decorative ? "none" : "separator"}
      aria-orientation={decorative ? undefined : orientation}
      ref={useMergedRef<HTMLElement>(hostRef, phaseRef, ref as React.Ref<HTMLElement> | undefined)}
      {...(ready ? hostProps : {})}
      {...phaseProps}
      style={{ ...(animate ? ({ "--ll-draw-delay": \`\${delay ?? 0}ms\` } as React.CSSProperties) : undefined), ...style }}
      className={cn("relative isolate shrink-0 outline-none", orientation === "horizontal" ? "h-4 w-full" : "h-full min-h-8 w-4", animate && MARK_REVEAL, className)}
      {...props}
    >
      {ready ? node : null}
    </div>
  )
}

export { Squiggle }
`;export{e as default};