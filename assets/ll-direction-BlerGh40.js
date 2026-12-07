var e=`"use client"

// From Looseleaf (https://kevintngo.github.io/looseleaf/#/components/direction), MIT. Copyright (c) 2026 Looseleaf contributors.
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
import { Direction, Slot } from "radix-ui"

import { InkContext, useInkContext, useMergedRef, type InkContextValue, type InkScopeProps } from "../ll-lib/ink/react"
import { cn } from "@/lib/utils"

type Dir = "ltr" | "rtl"

type DirectionScope = InkScopeProps & { dir: Dir }

function readDirection(from: Element | null): Dir | undefined {
  for (let el = from; el; el = el.parentElement) {
    const d = el.getAttribute("dir")
    if (d === "rtl" || d === "ltr") return d
  }
  return undefined
}

function DirectionProvider({
  dir,
  direction,
  asChild = false,
  className,
  children,
  ref,
  ...props
}: Omit<React.ComponentProps<"div">, "dir"> & {
  dir?: Dir
  direction?: Dir
  asChild?: boolean
}) {
  const explicit = direction ?? dir
  const hostRef = React.useRef<HTMLElement | null>(null)
  const [inherited, setInherited] = React.useState<Dir>("ltr")

  React.useLayoutEffect(() => {
    const host = hostRef.current
    if (explicit || !host) return
    const read = () => setInherited(readDirection(host.parentElement) ?? "ltr")
    read()
    if (typeof MutationObserver === "undefined") return
    const mo = new MutationObserver(read)
    mo.observe(host.ownerDocument.documentElement, { attributes: true, attributeFilter: ["dir"], subtree: true })
    return () => mo.disconnect()
  }, [explicit])

  const value: Dir = explicit ?? inherited
  const ink = useInkContext()
  const inkValue = React.useMemo<InkContextValue>(() => {
    const scope: DirectionScope = { ...ink.scope, dir: value }
    return { ...ink, dir: value, scope }
  }, [ink, value])

  const Comp = asChild ? Slot.Root : "div"
  return (
    <Direction.DirectionProvider dir={value}>
      <InkContext.Provider value={inkValue}>
        <Comp data-slot="direction" ref={useMergedRef(hostRef, ref)} dir={explicit} className={asChild ? className : cn("contents", className)} {...props}>
          {children}
        </Comp>
      </InkContext.Provider>
    </Direction.DirectionProvider>
  )
}

const useDirection: (localDir?: Dir) => Dir = Direction.useDirection

export { DirectionProvider, useDirection }
`;export{e as default};