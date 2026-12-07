var e=`"use client"

// From Looseleaf (https://kevintngo.github.io/looseleaf/#/components/underline), MIT. Copyright (c) 2026 Looseleaf contributors.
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
import { Slot } from "radix-ui"

import { MARK_WIPE, useMarkInk } from "../ll-lib/hooks/use-mark-ink"
import { useMergedRef } from "../ll-lib/ink/react"
import type { MarkPen, MarkWeight } from "../ll-lib/ink/recipes/text-marks-ink"
import { underlineRecipe, type UnderlineKind } from "../ll-lib/ink/recipes/underline-ink"
import { cn } from "@/lib/utils"

const FALLBACK: Record<MarkPen, string> = {
  ink: "decoration-ink",
  blue: "decoration-ink-you",
  red: "decoration-red",
  green: "decoration-green",
  pencil: "decoration-pencil-mark",
  marker: "decoration-marker",
  orange: "decoration-tangerine",
}

function Underline({
  kind = "single",
  tone = "ink",
  weight = "regular",
  animate = false,
  show = true,
  delay,
  seed,
  asChild = false,
  className,
  children,
  ref,
  ...props
}: React.ComponentProps<"span"> & {
  kind?: UnderlineKind
  tone?: MarkPen
  weight?: MarkWeight
  animate?: boolean
  show?: boolean
  delay?: number
  seed?: string | number
  asChild?: boolean
}) {
  const { hostRef, hostProps, nodes } = useMarkInk({
    recipe: underlineRecipe,
    params: { kind, tone, weight },
    kind: "underline",
    seed,
    animate,
    show,
    delay,
  })
  const Comp = asChild ? Slot.Root : "span"
  return (
    <Comp
      data-slot="underline"
      data-kind={kind}
      ref={useMergedRef<HTMLElement>(hostRef, ref as React.Ref<HTMLElement> | undefined)}
      {...hostProps}
      className={cn(
        "relative isolate underline decoration-1 underline-offset-[0.2em] data-[ink-ready]:no-underline data-[mark=off]:no-underline forced-colors:not-data-[mark=off]:underline! not-focus-visible:outline-none forced-colors:not-focus-visible:outline-none!",
        FALLBACK[tone],
        animate && "no-underline noscript:underline",
        animate && MARK_WIPE,
        className,
      )}
      {...props}
    >
      <Slot.Slottable>{children}</Slot.Slottable>
      {nodes}
    </Comp>
  )
}

export { Underline }
`;export{e as default};