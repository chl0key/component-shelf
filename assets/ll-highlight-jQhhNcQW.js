var e=`"use client"

// From Looseleaf (https://kevintngo.github.io/looseleaf/#/components/highlight), MIT. Copyright (c) 2026 Looseleaf contributors.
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
import { highlightRecipe } from "../ll-lib/ink/recipes/highlight-ink"
import type { HighlightTone } from "../ll-lib/ink/recipes/text-marks-ink"
import { cn } from "@/lib/utils"

const FAT = { light: 0.82, regular: 1, heavy: 1.22 } as const

function Highlight({
  tone = "yellow",
  weight = "regular",
  cover = "full",
  animate = false,
  show = true,
  delay,
  seed,
  asChild = false,
  className,
  children,
  ref,
  ...props
}: React.ComponentProps<"mark"> & {
  tone?: HighlightTone
  weight?: keyof typeof FAT
  cover?: "full" | "under"
  animate?: boolean
  show?: boolean
  delay?: number
  seed?: string | number
  asChild?: boolean
}) {
  const { hostRef, hostProps, nodes } = useMarkInk({
    recipe: highlightRecipe,
    params: { tone, fat: FAT[weight], cover },
    kind: "highlight",
    seed,
    animate,
    show,
    delay,
  })
  const Comp = asChild ? Slot.Root : "mark"
  return (
    <Comp
      data-slot="highlight"
      data-tone={tone}
      data-cover={cover}
      ref={useMergedRef<HTMLElement>(hostRef, ref as React.Ref<HTMLElement> | undefined)}
      {...hostProps}
      className={cn(
        "relative isolate text-inherit data-[ink-ready]:bg-transparent data-[mark=off]:bg-transparent not-focus-visible:outline-none forced-colors:not-focus-visible:outline-none!",
        animate && "bg-transparent noscript:bg-hi-select",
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

export { Highlight }
`;export{e as default};