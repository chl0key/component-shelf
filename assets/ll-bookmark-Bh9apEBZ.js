var e=`"use client"

// From Looseleaf (https://kevintngo.github.io/looseleaf/#/components/bookmark), MIT. Copyright (c) 2026 Looseleaf contributors.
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
import { Toggle as TogglePrimitive } from "radix-ui"

import { useShapedSheet } from "../ll-lib/hooks/use-paper-object"
import type { Accent } from "../ll-lib/ink/paper/props"
import { bookmarkRecipe } from "../ll-lib/ink/recipes/bookmark-ink"
import { cn } from "@/lib/utils"

const RIBBON_TILT = "[&>svg]:[rotate:clamp(calc(var(--ll-tilt-max)*-1),var(--ll-tilt,0deg),var(--ll-tilt-max))]"
const RIBBON_SHADOW = "data-[state=on]:[&>svg]:[filter:var(--ll-drop-sticker)]"

const FORCED_ON = "forced-colors:data-[state=on]:bg-[Highlight]"

type BookmarkProps = React.ComponentProps<typeof TogglePrimitive.Root> & {
  tone?: Accent
  tilt?: boolean | number
  seed?: string | number
  size?: readonly [number, number]
}

function Bookmark({ className, style, children, ref, tone = "tomato", tilt, seed, size, disabled, ...props }: BookmarkProps) {
  const o = useShapedSheet({ recipe: bookmarkRecipe, params: { tone, mode: "toggle", disabled: !!disabled }, ref: ref as React.Ref<HTMLElement>, seed, tilt, tiltMax: 1.4, size, kind: "bookmark" })
  return (
    <TogglePrimitive.Root
      data-slot="bookmark"
      disabled={disabled}
      {...o.root}
      {...props}
      className={cn("relative isolate inline-block h-12 w-8 shrink-0 cursor-pointer align-top after:absolute after:-inset-1.5 disabled:cursor-not-allowed", RIBBON_TILT, RIBBON_SHADOW, FORCED_ON, className)}
      style={{ ...o.root.style, ...style }}
    >
      {o.node}
      <span className="sr-only">{children ?? "Bookmark"}</span>
    </TogglePrimitive.Root>
  )
}

type BookmarkRibbonProps = React.ComponentProps<"div"> & {
  tone?: Accent
  tilt?: boolean | number
  seed?: string | number
  size?: readonly [number, number]
}

function BookmarkRibbon({ className, style, ref, tone = "tomato", tilt, seed, size, ...props }: BookmarkRibbonProps) {
  const o = useShapedSheet({ recipe: bookmarkRecipe, params: { tone, mode: "static", disabled: false }, ref: ref as React.Ref<HTMLElement>, seed, tilt, tiltMax: 1.4, size, kind: "bookmark" })
  return (
    <div
      data-slot="bookmark-ribbon"
      aria-hidden="true"
      {...o.root}
      {...props}
      className={cn("pointer-events-none relative isolate inline-block h-14 w-8 shrink-0 [&>svg]:[filter:var(--ll-drop-sticker)]", RIBBON_TILT, className)}
      style={{ ...o.root.style, ...style }}
    >
      {o.node}
    </div>
  )
}

export { Bookmark, BookmarkRibbon }
export type { BookmarkProps, BookmarkRibbonProps }
`;export{e as default};