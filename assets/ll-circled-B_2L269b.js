var e=`"use client"

// From Looseleaf (https://kevintngo.github.io/looseleaf/#/components/circled), MIT. Copyright (c) 2026 Looseleaf contributors.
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

import { MARK_REVEAL, useMarkInk } from "../ll-lib/hooks/use-mark-ink"
import { useMergedRef } from "../ll-lib/ink/react"
import { circledRecipe, type CircledShape } from "../ll-lib/ink/recipes/circled-ink"
import type { MarkPen, MarkWeight } from "../ll-lib/ink/recipes/text-marks-ink"
import { cn } from "@/lib/utils"

function Circled({
  shape = "circle",
  tone = "ink",
  weight = "regular",
  bleed,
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
  shape?: CircledShape
  tone?: MarkPen
  weight?: MarkWeight
  bleed?: number
  animate?: boolean
  show?: boolean
  delay?: number
  seed?: string | number
  asChild?: boolean
}) {
  const { hostRef, hostProps, nodes } = useMarkInk({
    recipe: circledRecipe,
    params: { shape, tone, weight, bleed },
    kind: "circled",
    seed,
    mode: "box",
    over: true,
    animate,
    show,
    delay,
  })
  const Comp = asChild ? Slot.Root : "span"
  return (
    <Comp
      data-slot="circled"
      data-shape={shape}
      ref={useMergedRef<HTMLElement>(hostRef, ref as React.Ref<HTMLElement> | undefined)}
      {...hostProps}
      className={cn(
        "relative isolate outline-1 outline-offset-2 outline-pencil-mark data-[ink-ready]:not-focus-visible:outline-none data-[mark=off]:outline-none",
        animate && "outline-none noscript:outline-1",
        animate && MARK_REVEAL,
        className,
      )}
      {...props}
    >
      <Slot.Slottable>{children}</Slot.Slottable>
      {nodes}
    </Comp>
  )
}

export { Circled }
`;export{e as default};