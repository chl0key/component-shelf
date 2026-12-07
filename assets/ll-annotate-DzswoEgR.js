var e=`"use client"

// From Looseleaf (https://kevintngo.github.io/looseleaf/#/components/annotate), MIT. Copyright (c) 2026 Looseleaf contributors.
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

import { Circled } from "../ll-circled/ll-circled"
import { Highlight } from "../ll-highlight/ll-highlight"
import { Scribble } from "../ll-scribble/ll-scribble"
import { Strike } from "../ll-strike/ll-strike"
import { Underline } from "../ll-underline/ll-underline"
import type { HighlightTone, MarkPen, MarkWeight } from "../ll-lib/ink/recipes/text-marks-ink"
import type { UnderlineKind } from "../ll-lib/ink/recipes/underline-ink"

export type AnnotateType = "underline" | "box" | "circle" | "highlight" | "strike-through" | "crossed-off" | "brackets" | "scribble"

type Common = {
  type: AnnotateType
  color?: HighlightTone | MarkPen
  weight?: MarkWeight
  kind?: UnderlineKind
  show?: boolean
  animate?: boolean
  delay?: number
  seed?: string | number
  className?: string
  children?: React.ReactNode
}

const HIGHLIGHTS: readonly string[] = ["yellow", "pink", "green", "blue", "orange", "lilac", "teal"]
const PENS: readonly string[] = ["ink", "blue", "red", "green", "pencil", "marker", "orange"]

function Annotate({ type, color, weight, kind, ...props }: Common & Omit<React.ComponentProps<"span">, keyof Common | "color">) {
  const pen: MarkPen | undefined = color && PENS.includes(color) ? (color as MarkPen) : undefined
  const tone: HighlightTone | undefined = color && HIGHLIGHTS.includes(color) ? (color as HighlightTone) : undefined
  switch (type) {
    case "highlight":
      return <Highlight data-annotate={type} tone={tone} weight={weight === "fine" ? "light" : weight === "brush" ? "heavy" : undefined} {...(props as React.ComponentProps<"mark">)} />
    case "underline":
      return <Underline data-annotate={type} kind={kind} tone={pen} weight={weight} {...props} />
    case "circle":
      return <Circled data-annotate={type} shape="circle" tone={pen} weight={weight} {...props} />
    case "box":
      return <Circled data-annotate={type} shape="box" tone={pen} weight={weight} {...props} />
    case "brackets":
      return <Circled data-annotate={type} shape="brackets" tone={pen} weight={weight} {...props} />
    case "strike-through":
      return <Strike data-annotate={type} kind="single" tone={pen} weight={weight} {...(props as React.ComponentProps<"s">)} />
    case "crossed-off":
      return <Strike data-annotate={type} kind="cross" tone={pen} weight={weight} {...(props as React.ComponentProps<"s">)} />
    case "scribble":
      return <Scribble data-annotate={type} tone={pen} weight={weight} {...props} />
    default:
      return <span {...props} />
  }
}

export { Annotate }
`;export{e as default};