var e=`"use client"

// From Looseleaf (https://kevintngo.github.io/looseleaf/#/components/radio-group), MIT. Copyright (c) 2026 Looseleaf contributors.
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
import { RadioGroup as RadioGroupPrimitive } from "radix-ui"

import { useInk, useMergedRef } from "../ll-lib/ink/react"
import { REVEAL_DASH, REVEAL_WHEN_CHECKED, markTouched } from "../ll-lib/ink/recipes/draw-on-ink"
import { radioRecipe } from "../ll-lib/ink/recipes/radio-group-ink"
import { cn } from "@/lib/utils"

const RadioGroupContext = React.createContext({ invalid: false, disabled: false })

function RadioGroup({ className, ...props }: React.ComponentProps<typeof RadioGroupPrimitive.Root>) {
  const invalid = props["aria-invalid"] === true || props["aria-invalid"] === "true"
  const group = React.useMemo(() => ({ invalid, disabled: !!props.disabled }), [invalid, props.disabled])
  return (
    <RadioGroupContext.Provider value={group}>
      <RadioGroupPrimitive.Root
        data-slot="radio-group"
        className={cn("grid gap-3 data-[orientation=horizontal]:flex data-[orientation=horizontal]:flex-wrap data-[orientation=horizontal]:gap-x-6", className)}
        {...props}
      />
    </RadioGroupContext.Provider>
  )
}

function RadioGroupItem({
  className,
  seed,
  disabled,
  ref,
  onClickCapture,
  ...props
}: React.ComponentProps<typeof RadioGroupPrimitive.Item> & {
  seed?: string | number
}) {
  const group = React.useContext(RadioGroupContext)
  const invalid = props["aria-invalid"] === true || props["aria-invalid"] === "true" || (group.invalid && props["aria-invalid"] === undefined)
  const off = !!disabled || group.disabled
  const { hostRef, hostProps, node } = useInk({ recipe: radioRecipe, params: { disabled: off, invalid }, kind: "radio", seed })
  return (
    <RadioGroupPrimitive.Item
      data-slot="radio-group-item"
      ref={useMergedRef<HTMLButtonElement>(hostRef, ref)}
      {...hostProps}
      disabled={disabled}
      onClickCapture={(e) => {
        markTouched(e)
        onClickCapture?.(e)
      }}
      className={cn(
        "peer relative isolate aspect-square size-4 shrink-0 after:absolute after:-inset-2 disabled:cursor-not-allowed",
        REVEAL_DASH,
        REVEAL_WHEN_CHECKED,
        "group-hover/field:[&>svg_[data-layer=hover]]:visible group-hover/field:[&>svg_[data-layer=hover]]:opacity-100",
        "has-[+[data-slot=label]:hover]:[&>svg_[data-layer=hover]]:visible has-[+[data-slot=label]:hover]:[&>svg_[data-layer=hover]]:opacity-100",
        "has-[+input+[data-slot=label]:hover]:[&>svg_[data-layer=hover]]:visible has-[+input+[data-slot=label]:hover]:[&>svg_[data-layer=hover]]:opacity-100",
        className
      )}
      {...props}
    >
      {node}
      <RadioGroupPrimitive.Indicator
        data-slot="radio-group-indicator"
        className="pointer-events-none absolute inset-0 hidden place-content-center leading-none font-bold forced-colors:grid forced-colors:before:content-['●']"
      />
    </RadioGroupPrimitive.Item>
  )
}

export { RadioGroup, RadioGroupItem }
`;export{e as default};