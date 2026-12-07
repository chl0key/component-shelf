var e=`"use client"

// From Looseleaf (https://kevintngo.github.io/looseleaf/#/components/separator), MIT. Copyright (c) 2026 Looseleaf contributors.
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
import { Separator as SeparatorPrimitive } from "radix-ui"

import { useInk, useMergedRef } from "../ll-lib/ink/react"
import { separatorRecipe, type SeparatorVariant } from "../ll-lib/ink/recipes/separator-ink"
import { cn } from "@/lib/utils"

type Orientation = "horizontal" | "vertical"

function Rule({
  variant,
  orientation,
  seed,
  className,
  children,
  ref,
  ...props
}: React.ComponentProps<"div"> & { variant: SeparatorVariant; orientation: Orientation; seed?: string | number }) {
  const { hostRef, hostProps, node } = useInk({ recipe: separatorRecipe, params: { variant, orientation }, kind: "rule", seed, still: true })
  return (
    <div
      ref={useMergedRef<HTMLDivElement>(hostRef, ref)}
      {...hostProps}
      data-variant={variant}
      className={cn(
        "relative isolate shrink-0 bg-pencil-mark/60 outline-hidden data-ink-ready:bg-transparent data-[orientation=horizontal]:h-px data-[orientation=horizontal]:w-full data-[orientation=horizontal]:overflow-x-clip data-[orientation=vertical]:h-full data-[orientation=vertical]:w-px data-[orientation=vertical]:overflow-y-clip",
        className
      )}
      {...props}
    >
      {node}
      {children}
    </div>
  )
}

function Separator({
  className,
  orientation = "horizontal",
  decorative = true,
  variant = "pencil",
  seed,
  children,
  ...props
}: Omit<React.ComponentProps<typeof SeparatorPrimitive.Root>, "asChild"> & {
  variant?: SeparatorVariant
  seed?: string | number
}) {
  if (children === undefined || children === null || children === false) {
    return (
      <SeparatorPrimitive.Root data-slot="separator" asChild decorative={decorative} orientation={orientation} {...props}>
        <Rule variant={variant} orientation={orientation} seed={seed} className={className} />
      </SeparatorPrimitive.Root>
    )
  }
  const vertical = orientation === "vertical"
  return (
    <SeparatorPrimitive.Root
      data-slot="separator"
      data-variant={variant}
      decorative={decorative}
      orientation={orientation}
      className={cn("flex shrink-0 items-center gap-3 data-[orientation=horizontal]:w-full data-[orientation=vertical]:h-full data-[orientation=vertical]:flex-col", className)}
      {...props}
    >
      <Rule variant={variant} orientation={orientation} seed={seed === undefined ? undefined : \`\${seed}:a\`} data-orientation={orientation} data-slot="separator-line" className={vertical ? "data-[orientation=vertical]:h-auto flex-1" : "data-[orientation=horizontal]:w-auto flex-1"} />
      <span data-slot="separator-label" className="shrink-0 font-hand text-sm leading-none font-bold text-muted-foreground select-none">
        {children}
      </span>
      <Rule variant={variant} orientation={orientation} seed={seed === undefined ? undefined : \`\${seed}:b\`} data-orientation={orientation} data-slot="separator-line" className={vertical ? "data-[orientation=vertical]:h-auto flex-1" : "data-[orientation=horizontal]:w-auto flex-1"} />
    </SeparatorPrimitive.Root>
  )
}

export { Separator }
`;export{e as default};