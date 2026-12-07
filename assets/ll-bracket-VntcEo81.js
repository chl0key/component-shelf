var e=`"use client"

// From Looseleaf (https://kevintngo.github.io/looseleaf/#/components/bracket), MIT. Copyright (c) 2026 Looseleaf contributors.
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
import { bracketRecipe, type BracketKind } from "../ll-lib/ink/recipes/bracket-ink"
import type { MarkPen, MarkWeight } from "../ll-lib/ink/recipes/text-marks-ink"
import { cn } from "@/lib/utils"

function Bracket({
  kind = "square",
  side = "start",
  tone = "ink",
  weight = "regular",
  inset = 8,
  animate = false,
  show = true,
  delay,
  seed,
  className,
  style,
  children,
  ref,
  ...props
}: React.ComponentProps<"div"> & {
  kind?: BracketKind
  side?: "start" | "end"
  tone?: MarkPen
  weight?: MarkWeight
  inset?: number
  animate?: boolean
  show?: boolean
  delay?: number
  seed?: string | number
}) {
  const { hostRef, hostProps, node } = useInk({ recipe: bracketRecipe, params: { kind, side, tone, weight, inset, animate }, kind: "bracket", seed })
  const { phaseRef, phaseProps } = useMarkPhase({ animate, show })
  const ready = !!node && show
  return (
    <div
      data-slot="bracket"
      data-kind={kind}
      data-side={side}
      ref={useMergedRef<HTMLElement>(hostRef, phaseRef, ref as React.Ref<HTMLElement> | undefined)}
      {...(ready ? hostProps : {})}
      {...phaseProps}
      style={{ ...(animate ? ({ "--ll-draw-delay": \`\${delay ?? 0}ms\` } as React.CSSProperties) : undefined), ...style }}
      className={cn("relative isolate outline-none", side === "start" ? "ps-7" : "pe-7", animate && MARK_REVEAL, className)}
      {...props}
    >
      {ready ? node : null}
      {children}
    </div>
  )
}

export { Bracket }
`;export{e as default};