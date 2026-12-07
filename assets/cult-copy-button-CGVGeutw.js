var e=`"use client";

// From Cult UI (https://www.cult-ui.com/docs/components/copy-button), MIT. Copyright (c) 2023 Jordan-Gilliam.
// Adapted for Chloe's component shelf: shadcn/ui primitives are imported from their shelf folders (registry/shadcn-*).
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
import { Check, Copy } from "lucide-react"
import { AnimatePresence, motion, useReducedMotion } from "motion/react"

import { cn } from "@/lib/utils"
import { Button } from "../shadcn-button/shadcn-button"

const ICON_SPRING = {
  type: "spring" as const,
  duration: 0.3,
  bounce: 0,
}

function iconMotion(reduceMotion: boolean) {
  if (reduceMotion) {
    return {
      initial: { opacity: 1, scale: 1, filter: "blur(0px)" },
      animate: { opacity: 1, scale: 1, filter: "blur(0px)" },
      exit: { opacity: 1, scale: 1, filter: "blur(0px)" },
      transition: { duration: 0 },
    }
  }
  return {
    initial: { opacity: 0, scale: 0.25, filter: "blur(4px)" },
    animate: { opacity: 1, scale: 1, filter: "blur(0px)" },
    exit: { opacity: 0, scale: 0.25, filter: "blur(4px)" },
    transition: ICON_SPRING,
  }
}

function legacyCopyToClipboard(value: string) {
  const textArea = document.createElement("textarea")
  textArea.value = value
  textArea.setAttribute("readonly", "")
  textArea.style.position = "fixed"
  textArea.style.opacity = "0"
  textArea.style.pointerEvents = "none"

  document.body.appendChild(textArea)
  textArea.focus()
  textArea.select()
  textArea.setSelectionRange(0, value.length)

  let hasCopied = false
  try {
    hasCopied = document.execCommand("copy")
  } catch {
    hasCopied = false
  }

  document.body.removeChild(textArea)
  return hasCopied
}

export async function copyToClipboardWithMeta(value: string) {
  if (typeof window === "undefined") {
    return false
  }

  if (!value) {
    return false
  }

  let hasCopied = false

  if (navigator.clipboard?.writeText) {
    try {
      await navigator.clipboard.writeText(value)
      hasCopied = true
    } catch {
      hasCopied = legacyCopyToClipboard(value)
    }
  } else {
    hasCopied = legacyCopyToClipboard(value)
  }

  if (!hasCopied) {
    return false
  }

  return true
}

export function CopyButton({
  value,
  className,
  variant = "ghost",
  layout = "inline",

  ...props
}: React.ComponentProps<typeof Button> & {
  value: string
  src?: string
  /** \`overlay\` = absolute corner for code blocks; \`inline\` = normal flow next to text */
  layout?: "inline" | "overlay"
  tooltip?: string
}) {
  const [hasCopied, setHasCopied] = React.useState(false)
  const reduceMotion = useReducedMotion()

  React.useEffect(() => {
    if (hasCopied) {
      const timer = setTimeout(() => setHasCopied(false), 2000)
      return () => clearTimeout(timer)
    }
  }, [hasCopied])

  const motionProps = iconMotion(!!reduceMotion)

  return (
    <Button
      aria-label={hasCopied ? "Copied to clipboard" : "Copy to clipboard"}
      className={cn(
        "before:-inset-2 touch-manipulation before:absolute before:z-[-1] before:content-['']",
        "motion-safe:active:scale-[0.96]",
        layout === "overlay" &&
          "absolute top-3 right-2 z-10 size-7 shrink-0 overflow-hidden bg-code focus-visible:opacity-100 [@media(hover:hover)]:hover:opacity-100",
        layout === "inline" && "relative shrink-0 overflow-hidden rounded-xl",
        className
      )}
      data-copied={hasCopied}
      data-slot="copy-button"
      onClick={async () => {
        const ok = await copyToClipboardWithMeta(value)

        if (ok) {
          setHasCopied(true)
        }
      }}
      size="icon"
      variant={variant}
      {...props}
    >
      <span aria-atomic="true" aria-live="polite" className="sr-only">
        {hasCopied ? "Copied" : ""}
      </span>
      <span
        aria-hidden="true"
        className="relative inline-flex size-4 items-center justify-center"
      >
        <AnimatePresence initial={false} mode="sync">
          {hasCopied ? (
            <motion.span
              className="absolute inset-0 flex items-center justify-center"
              key="check"
              {...motionProps}
            >
              <Check className="size-4" strokeWidth={2} />
            </motion.span>
          ) : (
            <motion.span
              className="absolute inset-0 flex items-center justify-center"
              key="copy"
              {...motionProps}
            >
              <Copy className="size-4" strokeWidth={2} />
            </motion.span>
          )}
        </AnimatePresence>
      </span>
    </Button>
  )
}
`;export{e as default};