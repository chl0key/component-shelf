var e=`"use client"

// From Looseleaf (https://kevintngo.github.io/looseleaf/#/components/label), MIT. Copyright (c) 2026 Looseleaf contributors.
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
import { Label as LabelPrimitive } from "radix-ui"

import type { ArtDef } from "../ll-lib/ink/art/types"
import { drawSkeleton, memo } from "../ll-lib/ink/art-draw"
import { cn } from "@/lib/utils"

const STAR: ArtDef = {
  kind: "icon",
  grid: 24,
  parts: [
    ["s", "M12.3 4.4 L11.7 19.6", 1.25],
    ["s", "M4.9 8.3 L19.3 15.9", 1.25],
    ["s", "M18.7 8.6 L6.4 15.4", 1.25],
  ],
  small: [
    ["s", "M12.4 3.4 L11.6 20.6", 1.05],
    ["s", "M3.9 7.6 L20.2 16.6", 1.05],
    ["s", "M19.4 7.9 L5.4 16.1", 1.05],
  ],
}

function RequiredMark({ seed }: { seed: string }) {
  const res = memo(\`label-star|\${seed}\`, () => drawSkeleton(STAR, 12, seed, { tone: "ui", kind: "icon" }))
  return (
    <svg
      data-slot="label-required"
      data-ink="icon"
      aria-hidden="true"
      focusable="false"
      viewBox={\`0 0 \${res.w} \${res.h}\`}
      className="pointer-events-none mt-px size-[0.8em] shrink-0 self-start overflow-visible text-red"
      dangerouslySetInnerHTML={{ __html: res.svg }}
    />
  )
}

function Label({
  className,
  required,
  seed,
  children,
  ...props
}: React.ComponentProps<typeof LabelPrimitive.Root> & {
  required?: boolean
  seed?: string | number
}) {
  const id = React.useId()
  return (
    <LabelPrimitive.Root
      data-slot="label"
      className={cn(
        "flex items-center gap-1 font-hand text-[15px] leading-none font-bold text-foreground select-none group-data-[disabled=true]:pointer-events-none group-data-[disabled=true]:text-pencil-text peer-disabled:cursor-not-allowed peer-disabled:text-pencil-text peer-has-[>input:disabled]:cursor-not-allowed peer-has-[>input:disabled]:text-pencil-text peer-has-[>textarea:disabled]:cursor-not-allowed peer-has-[>textarea:disabled]:text-pencil-text",
        className
      )}
      {...props}
    >
      {children}
      {required && <RequiredMark seed={seed === undefined ? id : String(seed)} />}
    </LabelPrimitive.Root>
  )
}

export { Label }
`;export{e as default};