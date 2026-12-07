var e=`"use client"

// From Looseleaf (https://kevintngo.github.io/looseleaf/#/components/empty), MIT. Copyright (c) 2026 Looseleaf contributors.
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
import { cva, type VariantProps } from "class-variance-authority"

import { Doodle } from "../ll-doodle/ll-doodle"
import { Mascot, type MascotPose } from "../ll-mascot/ll-mascot"
import { useInk, useMergedRef } from "../ll-lib/ink/react"
import { emptyFrameRecipe, emptyMediaRecipe } from "../ll-lib/ink/recipes/empty-ink"
import { cn } from "@/lib/utils"

const hasClass = (className: string | undefined, name: string) => !!className && className.split(/\\s+/).includes(name)

function Empty({ className, seed, ref, children, ...props }: React.ComponentProps<"div"> & { seed?: string | number }) {
  const framed = hasClass(className, "border")
  const { hostRef, hostProps, node } = useInk({ recipe: emptyFrameRecipe, params: {}, kind: "frame", seed, still: true })
  return (
    <div
      data-slot="empty"
      ref={useMergedRef<HTMLDivElement>(framed ? hostRef : undefined, ref)}
      {...(framed && node ? hostProps : {})}
      className={cn(
        "relative isolate flex min-w-0 flex-1 flex-col items-center justify-center gap-6 p-6 text-center text-balance md:p-12 [.border]:border-transparent",
        className
      )}
      {...props}
    >
      {framed ? node : null}
      {children}
    </div>
  )
}

function EmptyHeader({ className, ...props }: React.ComponentProps<"div">) {
  return <div data-slot="empty-header" className={cn("flex max-w-sm flex-col items-center gap-2 text-center", className)} {...props} />
}

const emptyMediaVariants = cva("mb-2 flex shrink-0 items-center justify-center [&_svg]:pointer-events-none [&_svg]:shrink-0", {
  variants: {
    variant: {
      default: "bg-transparent",
      icon: "relative isolate flex size-11 shrink-0 items-center justify-center text-foreground [&_svg:not(.absolute):not([class*='size-'])]:size-6",
    },
  },
  defaultVariants: {
    variant: "default",
  },
})

function EmptyMedia({
  className,
  variant = "default",
  pose,
  doodle,
  size,
  seed,
  ref,
  children,
  ...props
}: React.ComponentProps<"div"> &
  VariantProps<typeof emptyMediaVariants> & {
    pose?: MascotPose
    doodle?: string
    size?: number
    seed?: string | number
  }) {
  const tile = variant === "icon"
  const { hostRef, hostProps, node } = useInk({ recipe: emptyMediaRecipe, params: {}, kind: "tile", seed, still: true })
  return (
    <div
      data-slot="empty-icon"
      data-variant={variant}
      ref={useMergedRef<HTMLDivElement>(tile ? hostRef : undefined, ref)}
      {...(tile && node ? hostProps : {})}
      className={cn(emptyMediaVariants({ variant }), className)}
      {...props}
    >
      {tile ? node : null}
      {pose ? <Mascot pose={pose} size={size ?? 96} seed={seed} /> : null}
      {doodle ? <Doodle name={doodle} size={size ?? 80} seed={seed} /> : null}
      {children}
    </div>
  )
}

function EmptyTitle({ className, ...props }: React.ComponentProps<"div">) {
  return <div data-slot="empty-title" className={cn("font-script text-[1.65rem] leading-none font-semibold", className)} {...props} />
}

function EmptyDescription({ className, ...props }: React.ComponentProps<"p">) {
  return (
    <div
      data-slot="empty-description"
      className={cn("text-sm/relaxed text-muted-foreground [&>a]:text-link [&>a]:underline [&>a]:underline-offset-4 [&>a:hover]:text-link-hover", className)}
      {...props}
    />
  )
}

function EmptyContent({ className, ...props }: React.ComponentProps<"div">) {
  return <div data-slot="empty-content" className={cn("flex w-full max-w-sm min-w-0 flex-col items-center gap-4 text-sm text-balance", className)} {...props} />
}

export { Empty, EmptyHeader, EmptyTitle, EmptyDescription, EmptyContent, EmptyMedia }
`;export{e as default};