var e=`"use client"

// From Looseleaf (https://kevintngo.github.io/looseleaf/#/components/folder), MIT. Copyright (c) 2026 Looseleaf contributors.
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
import { Tabs as TabsPrimitive } from "radix-ui"

import { Paper, type PaperProps } from "../ll-paper/ll-paper"
import { usePaperDecor } from "../ll-lib/hooks/use-paper-object"
import { useInkFaces } from "../ll-lib/ink/paper/sheet-layers"
import type { StockName } from "../ll-lib/ink/paper/stocks"
import { useMergedRef } from "../ll-lib/ink/react"
import { folderBodyRecipe, folderTabRecipe } from "../ll-lib/ink/recipes/folder-ink"
import { cn } from "@/lib/utils"

const FolderContext = React.createContext<{ stock: StockName }>({ stock: "kraft" })

type FolderProps = Omit<React.ComponentProps<typeof TabsPrimitive.Root>, "orientation"> & {
  stock?: StockName
}

function Folder({ className, stock = "kraft", ...props }: FolderProps) {
  const ctx = React.useMemo(() => ({ stock }), [stock])
  return (
    <FolderContext.Provider value={ctx}>
      <TabsPrimitive.Root data-slot="folder" className={cn("flex w-full max-w-2xl flex-col", className)} {...props} orientation="horizontal" />
    </FolderContext.Provider>
  )
}

function FolderTabs({ className, ...props }: React.ComponentProps<typeof TabsPrimitive.List>) {
  return <TabsPrimitive.List data-slot="folder-tabs" className={cn("relative z-10 flex items-end gap-1 ps-4 pe-4", className)} {...props} />
}

function FolderTab({ className, children, ref, disabled, ...props }: React.ComponentProps<typeof TabsPrimitive.Trigger>) {
  const { stock } = React.useContext(FolderContext)
  const { hostRef, hostProps, node } = useInkFaces({ recipe: folderTabRecipe, params: { stock, disabled: !!disabled }, kind: "folder-tab", still: true })
  const merged = useMergedRef<HTMLButtonElement>(hostRef, ref)
  return (
    <TabsPrimitive.Trigger
      data-slot="folder-tab"
      ref={merged}
      disabled={disabled}
      {...(node ? hostProps : {})}
      className={cn(
        "relative isolate inline-flex h-9 items-center justify-center whitespace-nowrap px-6 pt-1 font-hand text-[15px] font-bold text-ink compact:h-8 compact:px-5 calm:h-7 calm:px-4",
        "cursor-pointer data-[state=active]:z-10 data-[state=active]:pt-0.5 data-[state=active]:text-ink disabled:cursor-not-allowed disabled:text-pencil-text",
        "data-[state=active]:[&>svg_[data-layer=hover]]:hidden",
        "forced-colors:data-[state=active]:bg-[Highlight] forced-colors:data-[state=active]:text-[HighlightText]",
        "not-data-[ink-ready]:border not-data-[ink-ready]:border-b-0 not-data-[ink-ready]:border-pencil-mark not-data-[ink-ready]:bg-index-card",
        className,
      )}
      {...props}
    >
      {node}
      {children}
    </TabsPrimitive.Trigger>
  )
}

type FolderContentProps = Omit<React.ComponentProps<typeof TabsPrimitive.Content>, "ref"> &
  Pick<PaperProps, "tilt" | "seed" | "edge" | "tape" | "tapeKind" | "fastener" | "fastenerTone" | "shadow" | "size"> & {
    crease?: boolean
    ref?: React.Ref<HTMLElement>
  }

function FolderContent({ className, children, ref, crease = true, tilt = false, seed, size, edge, tape, tapeKind, fastener, fastenerTone, shadow, ...props }: FolderContentProps) {
  const { stock } = React.useContext(FolderContext)
  const o = usePaperDecor({ recipe: folderBodyRecipe, params: { crease }, kind: "folder", ref, seed, tilt, size, enabled: crease })
  return (
    <TabsPrimitive.Content asChild {...props}>
      <Paper
        data-slot="folder-content"
        stock={stock}
        rules="none"
        edge={edge}
        tape={tape}
        tapeKind={tapeKind}
        fastener={fastener}
        fastenerTone={fastenerTone}
        shadow={shadow}
        size={size}
        {...o.paper}
        className={cn(o.paper.className, "min-h-40 px-6 pt-8 pb-6 text-ink", className)}
        style={o.paper.style}
      >
        {o.decor}
        {children}
      </Paper>
    </TabsPrimitive.Content>
  )
}

export { Folder, FolderTabs, FolderTab, FolderContent }
export type { FolderProps, FolderContentProps }
`;export{e as default};