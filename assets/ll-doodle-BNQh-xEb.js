var e=`"use client"

// From Looseleaf (https://kevintngo.github.io/looseleaf/#/components/doodle), MIT. Copyright (c) 2026 Looseleaf contributors.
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

import { cn } from "@/lib/utils"
import { useEnsureInkDefs } from "../ll-lib/ink/react"
import { doodles, type DoodleName } from "../ll-lib/ink/art/doodles"
import { drawSkeleton, memo } from "../ll-lib/ink/art-draw"
import type { ArtAccent, ArtDef } from "../ll-lib/ink/art/types"

function Doodle({
  name,
  size = 96,
  accent,
  seed,
  label,
  rotate,
  flip,
  className,
  style,
  ...props
}: Omit<React.ComponentProps<"svg">, "name" | "children" | "viewBox"> & {
  name: DoodleName | (string & {})
  size?: number
  accent?: ArtAccent
  seed?: string | number
  label?: string
  rotate?: number
  flip?: boolean
}) {
  useEnsureInkDefs()
  const def = (doodles as Record<string, ArtDef>)[name]
  if (!def) return null
  const px = Math.max(24, Math.round(size))
  const res = memo(\`doodle|\${name}|\${px}|\${accent ?? ""}|\${seed ?? ""}\`, () => drawSkeleton(def, px, seed ?? name, { tone: "doodle", accent, kind: "doodle" }))
  return (
    <svg
      data-slot="doodle"
      data-ink="doodle"
      data-doodle={name}
      aria-hidden={label ? undefined : true}
      role={label ? "img" : undefined}
      aria-label={label}
      focusable="false"
      viewBox={\`0 0 \${res.w} \${res.h}\`}
      width={px}
      height={px}
      style={rotate ? { rotate: \`\${rotate}deg\`, ...style } : style}
      className={cn("pointer-events-none shrink-0 overflow-visible", flip && "-scale-x-100", className)}
      dangerouslySetInnerHTML={{ __html: res.svg }}
      {...props}
    />
  )
}

export { Doodle }
export type { DoodleName }
`;export{e as default};