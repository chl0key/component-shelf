var e=`"use client"

// From Looseleaf (https://kevintngo.github.io/looseleaf/#/components/clipboard), MIT. Copyright (c) 2026 Looseleaf contributors.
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

import { Paper, type PaperProps } from "../ll-paper/ll-paper"
import { useShapedSheet } from "../ll-lib/hooks/use-paper-object"
import { dropShadow } from "../ll-lib/ink/paper/shadows"
import { PropSvg } from "../ll-lib/ink/paper/prop-svg"
import { useDensity, useInkSeed, useInkTier } from "../ll-lib/ink/react"
import { clipboardBoardRecipe, clipboardClip, type BoardTone } from "../ll-lib/ink/recipes/clipboard-ink"
import { cn } from "@/lib/utils"

type ClipboardProps = React.ComponentProps<"div"> & {
  tone?: BoardTone
  tilt?: boolean | number
  seed?: string | number
  size?: readonly [number, number]
}

function Clipboard({ className, style, children, ref, tone = "hardboard", tilt, seed: seedProp, size, ...props }: ClipboardProps) {
  const seed = useInkSeed(seedProp)
  const tier = useInkTier()
  const calm = useDensity() === "calm"
  const o = useShapedSheet({ recipe: clipboardBoardRecipe, params: { tone }, ref, seed, tilt, tiltMax: 1.2, size })
  const clip = React.useMemo(() => clipboardClip(\`\${seed}|clip\`, { width: 104, tier, calm }), [seed, tier, calm])
  return (
    <div
      data-slot="clipboard"
      data-tone={tone}
      {...o.root}
      {...props}
      className={cn("relative isolate flex w-full max-w-md flex-col px-6 pt-14 pb-6", !o.ready && "bg-kraft shadow-card", className)}
      style={{ ...o.root.style, ...style }}
    >
      {o.node}
      {children}
      <PropSvg
        res={clip}
        kind="prop"
        data-slot="clipboard-clip"
        className="pointer-events-none absolute top-3 left-1/2 z-(--ll-z-prop) -translate-x-1/2 calm:hidden"
        style={{ filter: dropShadow("prop") }}
      />
    </div>
  )
}

type ClipboardPaperProps = Omit<PaperProps, "stock" | "as"> & { stock?: PaperProps["stock"]; as?: "div" | "section" | "article" | "form" | "fieldset" }

function ClipboardPaper({ className, stock = "paper", rules = "ruled", as = "div", ...props }: ClipboardPaperProps) {
  return <Paper data-slot="clipboard-paper" as={as} stock={stock} rules={rules} className={cn("-mt-6 flex min-h-64 flex-1 flex-col pt-18 pe-5 pb-5 ps-14 text-ink rtl:[&>[data-slot=paper-rules]]:-scale-x-100", className)} {...props} />
}

export { Clipboard, ClipboardPaper }
export type { ClipboardProps, ClipboardPaperProps }
`;export{e as default};