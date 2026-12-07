var e=`"use client"

// From Looseleaf (https://kevintngo.github.io/looseleaf/#/components/breadcrumb), MIT. Copyright (c) 2026 Looseleaf contributors.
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
import { Slot } from "radix-ui"

import { Icon } from "../ll-icon/ll-icon"
import { useInk, useMergedRef } from "../ll-lib/ink/react"
import { breadcrumbPageRecipe } from "../ll-lib/ink/recipes/breadcrumb-ink"
import { cn } from "@/lib/utils"

function Breadcrumb({ ...props }: React.ComponentProps<"nav">) {
  return <nav aria-label="breadcrumb" data-slot="breadcrumb" {...props} />
}

function BreadcrumbList({ className, ...props }: React.ComponentProps<"ol">) {
  return <ol data-slot="breadcrumb-list" className={cn("flex flex-wrap items-center gap-1.5 font-hand text-base leading-6 break-words text-muted-foreground sm:gap-2", className)} {...props} />
}

function BreadcrumbItem({ className, ...props }: React.ComponentProps<"li">) {
  return <li data-slot="breadcrumb-item" className={cn("inline-flex items-center gap-1.5", className)} {...props} />
}

function BreadcrumbLink({
  asChild,
  className,
  ...props
}: React.ComponentProps<"a"> & {
  asChild?: boolean
}) {
  const Comp = asChild ? Slot.Root : "a"

  return <Comp data-slot="breadcrumb-link" className={cn("-mx-1 px-1 transition-colors hover:ll-swipe focus-visible:ll-swipe", className)} {...props} />
}

function BreadcrumbPage({ className, seed, ref, children, ...props }: React.ComponentProps<"span"> & { seed?: string | number }) {
  const { hostRef, hostProps, node } = useInk({ recipe: breadcrumbPageRecipe, params: {}, kind: "crumb", seed, still: true })
  return (
    <span
      data-slot="breadcrumb-page"
      role="link"
      aria-disabled="true"
      aria-current="page"
      ref={useMergedRef<HTMLSpanElement>(hostRef, ref)}
      {...(node ? hostProps : {})}
      className={cn("relative isolate inline-block px-0.5 pb-1 font-bold text-foreground", className)}
      {...props}
    >
      {node}
      {children}
    </span>
  )
}

function BreadcrumbSeparator({ children, className, ...props }: React.ComponentProps<"li">) {
  return (
    <li data-slot="breadcrumb-separator" role="presentation" aria-hidden="true" className={cn("text-pencil-mark [&>svg:not(.absolute):not([class*='size-'])]:size-4", className)} {...props}>
      {children ?? <Icon name="slash" size={16} />}
    </li>
  )
}

function BreadcrumbEllipsis({ className, ...props }: React.ComponentProps<"span">) {
  return (
    <span data-slot="breadcrumb-ellipsis" role="presentation" aria-hidden="true" className={cn("flex size-9 items-center justify-center", className)} {...props}>
      <Icon name="ellipsis" size={16} />
      <span className="sr-only">More</span>
    </span>
  )
}

export { Breadcrumb, BreadcrumbList, BreadcrumbItem, BreadcrumbLink, BreadcrumbPage, BreadcrumbSeparator, BreadcrumbEllipsis }
`;export{e as default};