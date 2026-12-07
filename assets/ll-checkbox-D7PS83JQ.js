var e=`"use client"

// From Looseleaf (https://kevintngo.github.io/looseleaf/#/components/checkbox), MIT. Copyright (c) 2026 Looseleaf contributors.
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
import { Checkbox as CheckboxPrimitive } from "radix-ui"

import { useInk, useMergedRef } from "../ll-lib/ink/react"
import { checkboxRecipe } from "../ll-lib/ink/recipes/checkbox-ink"
import { REVEAL_DASH, REVEAL_WHEN_CHECKED, REVEAL_WHEN_INDETERMINATE, markTouched } from "../ll-lib/ink/recipes/draw-on-ink"
import { cn } from "@/lib/utils"

function Checkbox({
  className,
  seed,
  disabled,
  ref,
  onClickCapture,
  ...props
}: React.ComponentProps<typeof CheckboxPrimitive.Root> & {
  seed?: string | number
}) {
  const invalid = props["aria-invalid"] === true || props["aria-invalid"] === "true"
  const forced = "data-focus-visible" in props
  const { hostRef, hostProps, node } = useInk({ recipe: checkboxRecipe, params: { disabled: !!disabled, invalid }, kind: "checkbox", seed, layers: forced ? "all" : undefined })
  return (
    <CheckboxPrimitive.Root
      data-slot="checkbox"
      ref={useMergedRef<HTMLButtonElement>(hostRef, ref)}
      {...hostProps}
      disabled={disabled}
      onClickCapture={(e) => {
        markTouched(e)
        onClickCapture?.(e)
      }}
      className={cn(
        "peer relative isolate size-4 shrink-0 after:absolute after:-inset-1.5 disabled:cursor-not-allowed",
        REVEAL_DASH,
        REVEAL_WHEN_CHECKED,
        REVEAL_WHEN_INDETERMINATE,
        "group-hover/field:[&>svg_[data-layer=hover]]:visible group-hover/field:[&>svg_[data-layer=hover]]:opacity-100",
        "has-[+[data-slot=label]:hover]:[&>svg_[data-layer=hover]]:visible has-[+[data-slot=label]:hover]:[&>svg_[data-layer=hover]]:opacity-100",
        "has-[+input+[data-slot=label]:hover]:[&>svg_[data-layer=hover]]:visible has-[+input+[data-slot=label]:hover]:[&>svg_[data-layer=hover]]:opacity-100",
        className
      )}
      {...props}
    >
      {node}
      <CheckboxPrimitive.Indicator
        data-slot="checkbox-indicator"
        className="pointer-events-none absolute inset-0 hidden place-content-center leading-none font-bold forced-colors:grid forced-colors:data-[state=checked]:before:content-['✓'] forced-colors:data-[state=indeterminate]:before:content-['–']"
      />
    </CheckboxPrimitive.Root>
  )
}

export { Checkbox }
`;export{e as default};