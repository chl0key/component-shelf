var e=`"use client"

// From Looseleaf (https://kevintngo.github.io/looseleaf/#/components/mascot), MIT. Copyright (c) 2026 Looseleaf contributors.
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
import { mascot, mascotProps, type MascotPose } from "../ll-lib/ink/art/mascots"
import { drawMascot } from "../ll-lib/ink/art/mascot-draw"
import { memo } from "../ll-lib/ink/art-draw"
import type { ArtDef } from "../ll-lib/ink/art/types"

const frames = mascotProps.frames as Record<string, ArtDef>

function Mascot({
  pose = "idle",
  size = 96,
  seed,
  label,
  frame,
  tier = "lo",
  shadow = true,
  className,
  style,
  ...props
}: Omit<React.ComponentProps<"svg">, "children" | "viewBox"> & {
  pose?: MascotPose | (string & {})
  size?: number
  seed?: string | number
  label?: string
  frame?: number
  tier?: "lo" | "hi"
  shadow?: boolean
}) {
  useEnsureInkDefs()
  const uid = React.useId().replace(/[^a-zA-Z0-9]/g, "")
  const flip = frame === undefined ? undefined : frames[\`\${pose}-\${frame}\`]
  const def = flip ?? (mascot as Record<string, ArtDef>)[pose]
  if (!def) return null
  const px = Math.max(16, Math.round(size))
  const res = memo(\`mascot|\${pose}|\${flip ? frame : ""}|\${px}|\${tier}|\${seed ?? ""}|\${uid}\`, () => drawMascot(def, px, seed ?? pose, { tier, idPrefix: \`ll-\${uid}\` }), 240)
  return (
    <svg
      data-slot="mascot"
      data-ink="mascot"
      data-pose={pose}
      data-frame={flip ? frame : undefined}
      aria-hidden={label ? undefined : true}
      role={label ? "img" : undefined}
      aria-label={label}
      focusable="false"
      viewBox={\`0 0 \${res.w} \${res.h}\`}
      width={res.w}
      height={res.h}
      style={style}
      className={cn("pointer-events-none shrink-0 overflow-visible", shadow && "ll-drop-sticker", className)}
      dangerouslySetInnerHTML={{ __html: res.svg }}
      {...props}
    />
  )
}

export { Mascot }
export type { MascotPose }
`;export{e as default};