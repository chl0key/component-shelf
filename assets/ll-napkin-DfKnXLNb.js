var e=`"use client"

// From Looseleaf (https://kevintngo.github.io/looseleaf/#/components/napkin), MIT. Copyright (c) 2026 Looseleaf contributors.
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
import { usePaperDecor } from "../ll-lib/hooks/use-paper-object"
import { napkinRecipe, type NapkinFold } from "../ll-lib/ink/recipes/napkin-ink"
import { cn } from "@/lib/utils"

type NapkinProps = Omit<PaperProps, "stock" | "rules"> & {
  fold?: NapkinFold
  stain?: boolean
}

function Napkin({ className, children, ref, fold = "quarter", stain = false, seed, tilt, size, style, ...props }: NapkinProps) {
  const o = usePaperDecor({ recipe: napkinRecipe, params: { fold, stain }, kind: "napkin", ref, seed, tilt, tiltMax: 1.2, size, enabled: fold !== "none" || stain })
  return (
    <Paper
      data-slot="napkin"
      data-fold={fold}
      stock="napkin"
      rules="none"
      size={size}
      {...o.paper}
      {...props}
      className={cn(o.paper.className, "flex min-h-56 w-72 flex-col gap-2 p-9 text-ink", className)}
      style={{ ...o.paper.style, ...style }}
    >
      {o.decor}
      {children}
    </Paper>
  )
}

function NapkinContent({ className, ...props }: React.ComponentProps<"div">) {
  return <div data-slot="napkin-content" className={cn("flex-1 font-script text-[1.5rem] leading-[1.15]", className)} {...props} />
}

function NapkinTitle({ className, ...props }: React.ComponentProps<"div">) {
  return <div data-slot="napkin-title" className={cn("font-script text-[2rem] leading-none font-bold", className)} {...props} />
}

function NapkinFooter({ className, ...props }: React.ComponentProps<"div">) {
  return <div data-slot="napkin-footer" className={cn("mt-auto text-sm text-ink-soft", className)} {...props} />
}

export { Napkin, NapkinTitle, NapkinContent, NapkinFooter }
export type { NapkinProps }
`;export{e as default};