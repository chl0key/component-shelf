var e=`"use client"

// From Looseleaf (https://kevintngo.github.io/looseleaf/#/components/stamp), MIT. Copyright (c) 2026 Looseleaf contributors.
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
import { stickers } from "../ll-lib/ink/art/stickers"
import { memo, stamp } from "../ll-lib/ink/art-draw"
import type { StampGen, StickerDef } from "../ll-lib/ink/art/types"

function Stamp({
  name,
  text,
  shape,
  ink,
  sub,
  ring,
  w,
  h,
  size,
  tilt,
  ghost,
  dashed,
  seed,
  label,
  className,
  style,
  ...props
}: Omit<React.ComponentProps<"svg">, "name" | "children" | "viewBox"> & {
  name?: string
  text?: string
  shape?: StampGen["shape"]
  ink?: StampGen["ink"]
  sub?: string
  ring?: string
  w?: number
  h?: number
  size?: number
  tilt?: number
  ghost?: boolean
  dashed?: boolean
  seed?: string | number
  label?: string
}) {
  useEnsureInkDefs()
  const preset = name ? ((stickers as Record<string, StickerDef>)[name] as StampGen | undefined) : undefined
  const p = preset && "gen" in preset && preset.gen === "stamp" ? preset : undefined
  const t = text ?? p?.text
  if (!t) return null
  const sh = shape ?? p?.shape ?? "rect"
  const opts = {
    ink: ink ?? p?.ink,
    sub: sub ?? p?.sub,
    ring: ring ?? p?.ring,
    w: size ?? w ?? p?.w,
    h: size ?? h ?? p?.h,
    tilt: tilt ?? p?.tilt,
    ghost: ghost ?? p?.ghost,
    dashed: dashed ?? p?.dashed,
    stars: p?.stars,
    wear: p?.wear,
    seed: seed ?? name ?? t,
  }
  const res = memo(\`stamp|\${t}|\${sh}|\${JSON.stringify(opts)}\`, () => stamp(t, sh, opts))
  return (
    <svg
      data-slot="stamp"
      data-ink="stamp"
      data-stamp={name ?? t}
      role="img"
      aria-label={label ?? t}
      focusable="false"
      viewBox={\`0 0 \${res.w} \${res.h}\`}
      width={res.w}
      height={res.h}
      style={style}
      className={cn("pointer-events-none shrink-0 overflow-visible", className)}
      dangerouslySetInnerHTML={{ __html: res.svg }}
      {...props}
    />
  )
}

export { Stamp }
`;export{e as default};