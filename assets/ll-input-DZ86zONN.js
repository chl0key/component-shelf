var e=`"use client"

// From Looseleaf (https://kevintngo.github.io/looseleaf/#/components/input), MIT. Copyright (c) 2026 Looseleaf contributors.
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

import { splitFieldClass } from "../ll-lib/field-class"
import { useInk } from "../ll-lib/ink/react"
import { inputRecipe } from "../ll-lib/ink/recipes/input-ink"
import { cn } from "@/lib/utils"

const control =
  "h-full w-full min-w-0 flex-1 appearance-none border-0 bg-transparent px-3 py-1 text-[length:inherit] [text-align:inherit] " +
  "file:me-3 file:inline-flex file:h-6 file:items-center file:border-0 file:bg-hi-select file:px-2 file:text-sm file:font-bold file:text-foreground " +
  "disabled:cursor-not-allowed disabled:text-pencil-text aria-invalid:pe-9 forced-colors:aria-invalid:underline forced-colors:aria-invalid:decoration-wavy " +
  "autofill:shadow-[inset_0_0_0_1000px_var(--ll-slip)] autofill:[-webkit-text-fill-color:var(--ll-input-ink)] " +
  "[&::-webkit-inner-spin-button]:appearance-none [&::-webkit-outer-spin-button]:appearance-none [&::-webkit-search-cancel-button]:appearance-none [&::-ms-reveal]:hidden " +
  "[&[type=number]]:[appearance:textfield] " +
  "[&[type=password]:not(:placeholder-shown)]:font-mono [&[type=password]:not(:placeholder-shown)]:tracking-wider"

const frame =
  "relative isolate flex h-9 w-full min-w-0 items-center font-hand text-base text-(--ll-input-ink) caret-(--ll-caret) compact:h-8 calm:h-7 calm:text-[15px]"

const isTrue = (v: unknown) => v === true || v === "true"

function InputControl({ className, type, ...props }: React.ComponentProps<"input">) {
  return <input type={type} data-slot="input" className={cn(control, className)} {...props} />
}

function Input({
  className,
  inputClassName,
  type,
  seed,
  style,
  ref,
  ...props
}: React.ComponentProps<"input"> & {
  inputClassName?: string
  seed?: string | number
}) {
  const { hostRef, hostProps, node } = useInk({
    recipe: inputRecipe,
    params: { disabled: !!props.disabled, invalid: isTrue(props["aria-invalid"]), readOnly: !!props.readOnly },
    kind: "field",
    seed,
    still: true,
  })
  if (type === "hidden") return <InputControl type="hidden" ref={ref} {...props} />
  const split = splitFieldClass(className)
  return (
    <span data-slot="input-frame" data-ink-focus="within" ref={hostRef} {...hostProps} style={style} className={cn(frame, split.frame)}>
      {node}
      <InputControl type={type} ref={ref} className={cn(split.control, inputClassName)} {...props} />
    </span>
  )
}

export { Input, InputControl }
`;export{e as default};