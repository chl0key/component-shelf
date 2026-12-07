var e=`"use client"

// From Looseleaf (https://kevintngo.github.io/looseleaf/#/components/tape), MIT. Copyright (c) 2026 Looseleaf contributors.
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

import { dropShadow, tiltFor } from "../ll-lib/ink/paper/shadows"
import { tape, type TapeEnds, type TapeKind } from "../ll-lib/ink/paper/props"
import { PropSvg } from "../ll-lib/ink/paper/prop-svg"
import { useDensity, useInkSeed, useInkTier } from "../ll-lib/ink/react"
import { cn } from "@/lib/utils"

type TapeProps = Omit<React.ComponentProps<"svg">, "children"> & {
  kind?: TapeKind
  length?: number
  height?: number
  angle?: number
  ends?: TapeEnds
  color?: "tomato" | "tangerine" | "lemon" | "grass" | "teal" | "sky" | "grape" | "bubblegum"
  seed?: string | number
}

function Tape({ kind = "masking", length = 72, height = 22, angle, ends, color, seed: seedProp, className, style, ...props }: TapeProps) {
  const seed = useInkSeed(seedProp)
  const tier = useInkTier()
  const calm = useDensity() === "calm"
  const res = React.useMemo(() => tape(\`\${seed}|tape\`, { kind, length, height, ends, color, tier, calm }), [seed, kind, length, height, ends, color, tier, calm])
  const deg = angle ?? tiltFor(\`\${seed}|tape\`, 4)
  return (
    <PropSvg
      res={res}
      kind="tape"
      data-slot="tape"
      data-kind={kind}
      className={cn("pointer-events-none relative z-(--ll-z-prop) block shrink-0", className)}
      style={{
        rotate: \`clamp(calc(var(--ll-tilt-max) * -2.5), \${deg}deg, calc(var(--ll-tilt-max) * 2.5))\`,
        filter: dropShadow("tape"),
        ...style,
      }}
      {...props}
    />
  )
}

export { Tape }
export type { TapeProps }
`;export{e as default};