var e=`"use client"

// From Cult UI (https://www.cult-ui.com/docs/components/halo-button), MIT. Copyright (c) 2023 Jordan-Gilliam.
// Adapted for Chloe's component shelf: based on the upstream demo, imports point at files on this shelf.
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

import { useState } from "react"
import { Loader2 } from "lucide-react"

import { HaloButton } from "./cult-halo-button"

/** How long the demo keeps \`isLoading\` true; wire your real mutation the same way. */
const MOCK_LOADING_MS = 2400

export default function HaloButtonDemo() {
  const [loading, setLoading] = useState(false)
  const [isContinueLoading, setIsContinueLoading] = useState(false)

  function simulateAsync() {
    setLoading(true)
    window.setTimeout(() => setLoading(false), 2200)
  }

  return (
    <div
      className="mx-auto max-w-3xl space-y-8 px-4 py-2"
      id="halo-button-section"
    >
      <div className="space-y-3 rounded-xl border bg-muted/30 p-6">
        <p className="font-medium text-muted-foreground text-sm">
          Default (translucent)
        </p>
        <div className="flex flex-wrap items-center gap-4">
          <HaloButton type="button">Continue</HaloButton>
          <HaloButton translucent={false} type="button">
            Solid surface
          </HaloButton>
        </div>
      </div>

      <div className="space-y-3 rounded-xl border bg-muted/30 p-6">
        <p className="font-medium text-muted-foreground text-sm">
          Loading state (async)
        </p>
        <p className="text-muted-foreground text-xs">
          Guard the click while loading, then clear after your mutation (here{" "}
          <code className="rounded bg-muted px-1 py-0.5 font-mono text-[0.7rem]">
            MOCK_LOADING_MS
          </code>
          ).
        </p>
        <div className="dark flex min-h-[120px] flex-col items-center justify-center rounded-lg bg-background p-8 ring-1 ring-border/60">
          <div className="w-full max-w-2xl">
            <HaloButton
              isLoading={isContinueLoading}
              loadingText="Working on it…"
              onClick={() => {
                if (isContinueLoading) {
                  return
                }
                setIsContinueLoading(true)
                window.setTimeout(
                  () => setIsContinueLoading(false),
                  MOCK_LOADING_MS
                )
              }}
              type="button"
            >
              Continue
            </HaloButton>
          </div>
        </div>
      </div>

      <div className="space-y-3 rounded-xl border bg-muted/30 p-6">
        <p className="font-medium text-muted-foreground text-sm">Loading</p>
        <p className="text-muted-foreground text-xs">
          <code className="rounded bg-muted px-1 py-0.5 font-mono text-[0.7rem]">
            isLoading
          </code>{" "}
          shows{" "}
          <code className="rounded bg-muted px-1 py-0.5 font-mono text-[0.7rem]">
            loadingText
          </code>{" "}
          and disables the control.
        </p>
        <div className="flex flex-wrap items-center gap-4">
          <HaloButton
            isLoading={loading}
            loadingCharDurationSec={0.22}
            loadingStaggerSec={0.028}
            loadingText="Processing…"
            onClick={simulateAsync}
            type="button"
          >
            Save
          </HaloButton>
        </div>
      </div>

      <div className="space-y-3 rounded-xl border bg-muted/30 p-6">
        <p className="font-medium text-muted-foreground text-sm">
          Non-string children
        </p>
        <p className="text-muted-foreground text-xs">
          Stagger applies only when the label is a string.
        </p>
        <div className="flex flex-wrap items-center gap-4">
          <HaloButton type="button">
            <span className="inline-flex items-center gap-2">
              <Loader2 aria-hidden className="size-4 opacity-70" />
              With icon
            </span>
          </HaloButton>
        </div>
      </div>
    </div>
  )
}
`;export{e as default};