var e=`"use client"

// From Looseleaf (https://kevintngo.github.io/looseleaf/#/components/sticker), MIT. Copyright (c) 2026 Looseleaf contributors.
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
import { stickers, type StickerName } from "../ll-lib/ink/art/stickers"
import { memo, renderSticker } from "../ll-lib/ink/art-draw"
import { hashSeed } from "../ll-lib/ink/rng"
import type { StickerDef } from "../ll-lib/ink/art/types"

const autoTilt = (seed: string): number => ((hashSeed(seed) % 640) - 320) / 100

function Sticker({
  name,
  size = 96,
  peel = false,
  rotate = "auto",
  border,
  shadow = true,
  seed,
  label,
  className,
  style,
  ...props
}: Omit<React.ComponentProps<"svg">, "name" | "children" | "viewBox"> & {
  name: StickerName | (string & {})
  size?: number
  peel?: boolean | number
  rotate?: number | "auto"
  border?: number
  shadow?: boolean
  seed?: string | number
  label?: string
}) {
  useEnsureInkDefs()
  const def = (stickers as Record<string, StickerDef>)[name]
  const uid = React.useId().replace(/[^a-zA-Z0-9]/g, "")
  if (!def) return null
  const px = Math.max(32, Math.round(size))
  const s = \`\${seed ?? name}\`
  const res = memo(\`sticker|\${name}|\${px}|\${peel}|\${border ?? ""}|\${s}|\${uid}\`, () => renderSticker(def, px, s, { peel: peel === false ? undefined : peel, border, idPrefix: \`ll-\${uid}\` }), 120)
  const tilt = rotate === "auto" ? autoTilt(s) : rotate
  return (
    <svg
      data-slot="sticker"
      data-ink="sticker"
      data-sticker={name}
      aria-hidden={label ? undefined : true}
      role={label ? "img" : undefined}
      aria-label={label}
      focusable="false"
      viewBox={\`0 0 \${res.w} \${res.h}\`}
      width={res.w}
      height={res.h}
      style={rotate === "auto" ? ({ "--ll-tilt": \`\${tilt}deg\`, ...style } as React.CSSProperties) : tilt ? { rotate: \`\${tilt}deg\`, ...style } : style}
      className={cn("pointer-events-none shrink-0 overflow-visible", shadow && "ll-drop-sticker", rotate === "auto" && "ll-tilt-layer", className)}
      dangerouslySetInnerHTML={{ __html: res.svg }}
      {...props}
    />
  )
}

export { Sticker }
export type { StickerName }
`;export{e as default};