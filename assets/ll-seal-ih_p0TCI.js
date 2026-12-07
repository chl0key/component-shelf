var e=`"use client"

// From Looseleaf (https://kevintngo.github.io/looseleaf/#/components/seal), MIT. Copyright (c) 2026 Looseleaf contributors.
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

import { useEnsureInkDefs, useInkTier } from "../ll-lib/ink/react"
import { memo } from "../ll-lib/ink/art-draw"
import { hashSeed } from "../ll-lib/ink/rng"
import { sealArt, sealMarkList, sealVariantList, type SealMark, type SealParams, type SealTone, type SealVariant } from "../ll-lib/ink/recipes/seal-ink"
import { cn } from "@/lib/utils"

const autoTilt = (seed: string): number => ((hashSeed(seed) % 640) - 320) / 100

function describe(p: { variant: SealVariant; text?: string; sub?: string; mark?: SealMark }): string {
  if (p.text) return p.sub ? \`\${p.text}, \${p.sub}\` : p.text
  if (p.mark === "check") return "Verified"
  if (p.mark === "star") return "Award"
  return \`\${p.variant} seal\`
}

type SealProps = Omit<React.ComponentProps<"svg">, "children" | "viewBox" | "name"> & {
  variant?: SealVariant
  text?: string
  sub?: string
  mark?: SealMark
  tone?: SealTone
  ribbon?: SealTone
  ring?: string
  deco?: "tick" | "star" | "sparkle" | "swoosh" | "percent"
  size?: number
  tier?: "lo" | "hi"
  tilt?: number | "auto"
  shadow?: boolean
  label?: string
  decorative?: boolean
  seed?: string | number
}

function Seal({
  variant = "scallop",
  text,
  sub,
  mark,
  tone,
  ribbon,
  ring,
  deco,
  size = 96,
  tier: tierProp,
  tilt = 0,
  shadow = true,
  label,
  decorative = false,
  seed,
  className,
  style,
  ...props
}: SealProps) {
  useEnsureInkDefs()
  const providerTier = useInkTier()
  const tier = tierProp ?? providerTier
  const s = \`\${seed ?? \`\${variant}:\${text ?? mark ?? ""}\`}\`
  const params: SealParams = { variant, text, sub, mark, tone, ribbon, ring, deco }
  const px = Math.max(16, Math.round(size))
  const res = memo(\`seal|\${px}|\${tier}|\${s}|\${JSON.stringify(params)}\`, () => sealArt(params, px, s, tier), 200)
  const deg = tilt === "auto" ? autoTilt(s) : tilt
  return (
    <svg
      data-slot="seal"
      data-ink="badge"
      data-variant={variant}
      role={decorative ? undefined : "img"}
      aria-hidden={decorative ? true : undefined}
      aria-label={decorative ? undefined : (label ?? describe({ variant, text, sub, mark }))}
      focusable="false"
      viewBox={\`0 0 \${res.w} \${res.h}\`}
      width={res.w}
      height={res.h}
      style={{ ...(deg ? { rotate: tilt === "auto" ? \`clamp(calc(var(--ll-tilt-max) * -1.6), \${deg}deg, calc(var(--ll-tilt-max) * 1.6))\` : \`\${deg}deg\` } : null), ...style }}
      className={cn("pointer-events-none inline-block shrink-0 overflow-visible align-middle", shadow && "ll-drop-sticker", className)}
      dangerouslySetInnerHTML={{ __html: res.svg }}
      {...props}
    />
  )
}

export { Seal, sealVariantList, sealMarkList }
export type { SealProps, SealVariant, SealMark }
`;export{e as default};