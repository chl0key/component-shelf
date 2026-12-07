var e=`"use client"

// From Looseleaf (https://kevintngo.github.io/looseleaf/#/components/tally), MIT. Copyright (c) 2026 Looseleaf contributors.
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

import { BlockSvg, MARK_WIPE, useMarkPhase } from "../ll-lib/hooks/use-mark-ink"
import { useInkContext, useInkCore, useMergedRef } from "../ll-lib/ink/react"
import type { MarkPen, MarkWeight } from "../ll-lib/ink/recipes/text-marks-ink"
import { tallyBox, tallyRecipe } from "../ll-lib/ink/recipes/tally-ink"
import { cn } from "@/lib/utils"

const SIZES = { sm: 14, md: 22, lg: 34 } as const

function Tally({
  count,
  size = "md",
  tone = "ink",
  weight = "regular",
  label,
  animate = false,
  show = true,
  delay,
  seed,
  className,
  style,
  ref,
  ...props
}: Omit<React.ComponentProps<"span">, "children"> & {
  count: number
  size?: keyof typeof SIZES | number
  tone?: MarkPen
  weight?: MarkWeight
  label?: string
  animate?: boolean
  show?: boolean
  delay?: number
  seed?: string | number
}) {
  const n = Math.max(0, Math.min(99, Math.floor(Number.isFinite(count) ? count : 0)))
  const gh = typeof size === "number" ? size : SIZES[size]
  const box = tallyBox(n, gh)
  const { dir } = useInkContext()
  const { hostRef, hostProps, frame } = useInkCore({
    recipe: tallyRecipe,
    params: { count: n, gh, tone, weight, rtl: dir === "rtl" },
    size: [Math.max(4, box.w), box.h],
    seed,
  })
  const { phaseRef, phaseProps } = useMarkPhase({ animate, show })
  return (
    <span
      data-slot="tally"
      data-count={n}
      role="img"
      aria-label={label ?? String(n)}
      ref={useMergedRef<HTMLElement>(hostRef, phaseRef, ref as React.Ref<HTMLElement> | undefined)}
      {...(show ? hostProps : {})}
      {...phaseProps}
      style={{ width: box.w, height: box.h, ...(animate ? ({ "--ll-draw-delay": \`\${delay ?? 0}ms\` } as React.CSSProperties) : undefined), ...style }}
      className={cn("relative isolate inline-block shrink-0 align-middle outline-none", animate && MARK_WIPE, className)}
      {...props}
    >
      {show && frame ? <BlockSvg kind="tally" frame={frame} keep /> : null}
    </span>
  )
}

export { Tally }
`;export{e as default};