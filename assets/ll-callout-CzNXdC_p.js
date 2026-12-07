var e=`"use client"

// From Looseleaf (https://kevintngo.github.io/looseleaf/#/components/callout), MIT. Copyright (c) 2026 Looseleaf contributors.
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

import { Arrow } from "../ll-arrow/ll-arrow"
import { Handwritten } from "../ll-handwritten/ll-handwritten"
import { useMarkPhase } from "../ll-lib/hooks/use-mark-ink"
import { useMergedRef } from "../ll-lib/ink/react"
import type { ArrowCurve, ArrowDirection, ArrowHead } from "../ll-lib/ink/recipes/arrow-ink"
import type { MarkPen, MarkWeight } from "../ll-lib/ink/recipes/text-marks-ink"
import { cn } from "@/lib/utils"

const LAYOUT: Record<ArrowDirection, string> = {
  right: "flex-row items-center",
  left: "flex-row-reverse items-center",
  down: "flex-col items-center",
  up: "flex-col-reverse items-center",
  "down-right": "flex-row items-start",
  "down-left": "flex-row-reverse items-start",
  "up-right": "flex-row items-end",
  "up-left": "flex-row-reverse items-end",
}

function Callout({
  direction = "left",
  curve = "curved",
  head = "v",
  tone = "blue",
  weight = "regular",
  bend = "up",
  arrow = true,
  arrowClassName,
  animate = false,
  show = true,
  delay,
  seed,
  className,
  children,
  ref,
  ...props
}: React.ComponentProps<"span"> & {
  direction?: ArrowDirection
  curve?: ArrowCurve
  head?: ArrowHead
  tone?: MarkPen
  weight?: MarkWeight
  bend?: "up" | "down"
  arrow?: boolean
  arrowClassName?: string
  animate?: boolean
  show?: boolean
  delay?: number
  seed?: string | number
}) {
  const { phaseRef, phaseProps } = useMarkPhase({ animate, show })
  const arrowEl = arrow ? (
    <Arrow
      aria-hidden
      direction={direction}
      curve={curve}
      head={head}
      tone={tone}
      weight={weight}
      bend={bend}
      animate={animate}
      show={show}
      delay={(delay ?? 0) + 250}
      seed={seed === undefined ? undefined : \`\${seed}:arrow\`}
      className={cn("h-10 w-14", arrowClassName)}
    />
  ) : null
  const vertical = direction === "up" || direction === "down"
  return (
    <span
      data-slot="callout"
      role="note"
      ref={useMergedRef<HTMLElement>(phaseRef, ref as React.Ref<HTMLElement> | undefined)}
      {...phaseProps}
      className={cn(
        "group/callout inline-flex gap-1.5 data-[mark=off]:hidden",
        LAYOUT[direction],
        vertical && "gap-0.5",
        className,
      )}
      {...props}
    >
      <Handwritten
        as="span"
        seed={seed}
        data-slot="callout-text"
        style={animate && delay ? ({ transitionDelay: \`\${delay}ms\` } as React.CSSProperties) : undefined}
        className={cn(
          "max-w-[16ch] font-script text-[22px] leading-[1.05] text-ink-you",
          animate && "transition-opacity duration-(--ll-dur-sheet) ease-out group-data-[mark=idle]/callout:opacity-0",
          vertical && "max-w-[22ch] text-center",
        )}
      >
        {children}
      </Handwritten>
      {arrowEl}
    </span>
  )
}

export { Callout }
`;export{e as default};