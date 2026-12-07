var e=`"use client"

// From Looseleaf (https://kevintngo.github.io/looseleaf/#/components/kbd), MIT. Copyright (c) 2026 Looseleaf contributors.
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

import { IconSizeContext, useInk, useMergedRef } from "../ll-lib/ink/react"
import { kbdRecipe } from "../ll-lib/ink/recipes/kbd-ink"
import { cn } from "@/lib/utils"

function Kbd({
  className,
  seed,
  ref,
  ...props
}: React.ComponentProps<"kbd"> & {
  seed?: string | number
}) {
  const { hostRef, hostProps, node } = useInk({ recipe: kbdRecipe, params: {}, kind: "keycap", seed, still: true })
  const { children, ...rest } = props
  return (
    <IconSizeContext value={14}>
      <kbd
        data-slot="kbd"
        data-ink-sink="self"
        ref={useMergedRef<HTMLElement>(hostRef, ref)}
        {...hostProps}
        className={cn(
          "relative isolate inline-flex h-6 w-fit min-w-6 items-center justify-center gap-1 pr-[6.4px] pl-1 pb-[2.4px] font-hand text-sm leading-none font-normal whitespace-nowrap text-muted-foreground select-none",
          "transition-[translate] duration-(--ll-dur-press) ease-out active:translate-y-[1.6px] [&[data-pressed]:not([data-pressed=false])]:translate-y-[1.6px]",
          "[&_svg]:pointer-events-none [&_svg:not(.absolute):not([class*='size-'])]:size-3.5",
          "calm:h-5 calm:pr-1 calm:pb-0",
          "[[data-slot=tooltip-content]_&]:text-inherit",
          className
        )}
        {...rest}
      >
        {node}
        {children}
      </kbd>
    </IconSizeContext>
  )
}

function KbdGroup({ className, ...props }: React.ComponentProps<"kbd">) {
  return <kbd data-slot="kbd-group" className={cn("inline-flex items-center gap-1", className)} {...props} />
}

export { Kbd, KbdGroup }
`;export{e as default};