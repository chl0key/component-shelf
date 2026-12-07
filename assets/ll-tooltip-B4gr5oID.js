var e=`"use client"

// From Looseleaf (https://kevintngo.github.io/looseleaf/#/components/tooltip), MIT. Copyright (c) 2026 Looseleaf contributors.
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
import { Tooltip as TooltipPrimitive } from "radix-ui"

import { Paper, type PaperProps } from "../ll-paper/ll-paper"
import { PropSvg } from "../ll-lib/ink/paper/prop-svg"
import { useDensity, useInkScope, useInkSeed, useInkTier } from "../ll-lib/ink/react"
import { pointerMark } from "../ll-lib/ink/recipes/overlay-ink"
import { cn } from "@/lib/utils"

function TooltipProvider({ delayDuration = 0, ...props }: React.ComponentProps<typeof TooltipPrimitive.Provider>) {
  return <TooltipPrimitive.Provider data-slot="tooltip-provider" delayDuration={delayDuration} {...props} />
}

function Tooltip({ ...props }: React.ComponentProps<typeof TooltipPrimitive.Root>) {
  return <TooltipPrimitive.Root data-slot="tooltip" {...props} />
}

function TooltipTrigger({ ...props }: React.ComponentProps<typeof TooltipPrimitive.Trigger>) {
  return <TooltipPrimitive.Trigger data-slot="tooltip-trigger" {...props} />
}

function TooltipPointer({ seed }: { seed: string }) {
  const tier = useInkTier()
  const calm = useDensity() === "calm"
  const res = React.useMemo(() => pointerMark(\`\${seed}|pointer\`, { tier, calm, w: 18, h: 16 }), [seed, tier, calm])
  return (
    <TooltipPrimitive.Arrow asChild>
      <PropSvg
        res={res}
        kind="prop"
        data-slot="tooltip-arrow"
        width={res.w}
        height={res.h}
        viewBox={\`0 0 \${res.w} \${res.h}\`}
        preserveAspectRatio="xMidYMid meet"
        className="pointer-events-none"
      />
    </TooltipPrimitive.Arrow>
  )
}

function TooltipContent({
  className,
  sideOffset = 1,
  collisionPadding = 8,
  stock = "sticky-yellow",
  tilt = true,
  arrow = true,
  seed: seedProp,
  children,
  ...props
}: React.ComponentProps<typeof TooltipPrimitive.Content> &
  Pick<PaperProps, "stock" | "tilt" | "seed"> & {
    arrow?: boolean
  }) {
  const scope = useInkScope()
  const seed = useInkSeed(seedProp)
  return (
    <TooltipPrimitive.Portal>
      <TooltipPrimitive.Content asChild sideOffset={sideOffset} collisionPadding={collisionPadding} {...props}>
        <Paper
          data-slot="tooltip-content"
          stock={stock}
          tilt={tilt}
          rules="none"
          seed={seed}
          {...scope}
          className={cn(
            "z-(--ll-z-popover) w-fit max-w-[min(22rem,calc(100vw-1rem))] origin-(--radix-tooltip-content-transform-origin) px-2.5 py-1.5 text-sm/snug break-words text-balance text-foreground",
            "duration-(--ll-dur-pop) animate-in fade-in-0 zoom-in-95 data-[side=bottom]:slide-in-from-top-2 data-[side=left]:slide-in-from-right-2 data-[side=right]:slide-in-from-left-2 data-[side=top]:slide-in-from-bottom-2",
            "data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=closed]:zoom-out-95",
            className
          )}
        >
          {children}
          {arrow && <TooltipPointer seed={seed} />}
        </Paper>
      </TooltipPrimitive.Content>
    </TooltipPrimitive.Portal>
  )
}

export { Tooltip, TooltipTrigger, TooltipContent, TooltipProvider }
`;export{e as default};