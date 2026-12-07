var e=`"use client"

// From Looseleaf (https://kevintngo.github.io/looseleaf/#/components/skeleton), MIT. Copyright (c) 2026 Looseleaf contributors.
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

import { useInkSeed } from "../ll-lib/ink/react"
import { hashSeed } from "../ll-lib/ink/rng"
import { SKELETON_FRAMES, skeletonCss } from "../ll-lib/ink/recipes/skeleton-ink"
import { cn } from "@/lib/utils"

function Skeleton({ className, style, seed, ...props }: React.ComponentProps<"div"> & { seed?: string | number }) {
  const id = useInkSeed(seed)
  const phase = hashSeed(id) % SKELETON_FRAMES
  return (
    <>
      <style href="ll-skeleton" precedence="low">
        {skeletonCss()}
      </style>
      <div data-slot="skeleton" style={{ "--ll-sk-phase": phase, ...style } as React.CSSProperties} className={cn("block", className)} {...props} />
    </>
  )
}

export { Skeleton }
`;export{e as default};