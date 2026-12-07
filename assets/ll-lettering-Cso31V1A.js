var e=`"use client"

// From Looseleaf (https://kevintngo.github.io/looseleaf/#/components/lettering), MIT. Copyright (c) 2026 Looseleaf contributors.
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

import { Handwritten } from "../ll-handwritten/ll-handwritten"
import { cn } from "@/lib/utils"

const SIZE = {
  sm: "text-3xl",
  md: "text-5xl",
  lg: "text-6xl",
  xl: "text-7xl sm:text-8xl",
  hero: "text-7xl sm:text-9xl",
} as const

const TONE = {
  marker: "[--ll-riso:var(--ll-marker)]",
  tomato: "[--ll-riso:var(--ll-tomato)]",
  tangerine: "[--ll-riso:var(--ll-tangerine)]",
  lemon: "[--ll-riso:var(--ll-lemon)]",
  grass: "[--ll-riso:var(--ll-grass)]",
  teal: "[--ll-riso:var(--ll-teal)]",
  sky: "[--ll-riso:var(--ll-sky)]",
  grape: "[--ll-riso:var(--ll-grape)]",
  bubblegum: "[--ll-riso:var(--ll-bubblegum)]",
} as const

const DUOTONE =
  "[text-shadow:calc(0.055em*var(--ll-misreg-k))_calc(0.045em*var(--ll-misreg-k))_0_var(--ll-riso),calc(-0.035em*var(--ll-misreg-k))_calc(0.07em*var(--ll-misreg-k))_0_var(--ll-riso-b)]"

function Lettering({
  as: Comp = "h2",
  size = "lg",
  tone = "marker",
  duotone,
  wobble = 0,
  seed,
  className,
  style,
  children,
  ...props
}: Omit<React.ComponentProps<"h2">, "ref"> & {
  as?: React.ElementType
  size?: keyof typeof SIZE
  tone?: keyof typeof TONE
  duotone?: keyof typeof TONE
  wobble?: number
  seed?: string | number
  ref?: React.Ref<HTMLElement>
}) {
  const second = duotone ? ({ "--ll-riso-b": \`var(--ll-\${duotone})\` } as React.CSSProperties) : undefined
  return (
    <Comp
      data-slot="lettering"
      data-size={size}
      style={{ ...second, ...style }}
      className={cn("ll-riso font-script leading-[0.95] font-bold tracking-tight text-balance text-ink", SIZE[size], TONE[tone], duotone && DUOTONE, className)}
      {...props}
    >
      {wobble > 0 ? (
        <Handwritten as="span" strength={wobble} seed={seed}>
          {children}
        </Handwritten>
      ) : (
        children
      )}
    </Comp>
  )
}

export { Lettering }
`;export{e as default};