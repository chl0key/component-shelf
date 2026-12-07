var e=`"use client"

// From Cult UI (https://www.cult-ui.com/docs/components/halo-progress), MIT. Copyright (c) 2023 Jordan-Gilliam.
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

import { useEffect, useState } from "react"

import { HaloProgress } from "./cult-halo-progress"

export default function HaloProgressDemo() {
  const [pct, setPct] = useState(0)

  useEffect(() => {
    if (pct >= 100) {
      return
    }
    const id = window.setInterval(() => {
      setPct((p) => Math.min(100, p + 2))
    }, 120)
    return () => window.clearInterval(id)
  }, [pct])

  return (
    <main className="flex w-full flex-col items-center justify-center">
      <div className="w-full max-w-md space-y-10">
        <section className="space-y-3">
          <h2 className="font-semibold text-foreground text-lg tracking-tight">
            Determinate
          </h2>
          <p className="text-pretty text-muted-foreground text-sm">
            Shows a known completion percentage with an optional label and
            numeric value — suited to uploads and other bounded tasks.
          </p>
          <HaloProgress
            label="Uploading"
            showValue
            value={pct === 100 ? 100 : pct}
          />
          <div className="flex gap-2">
            <button
              className="rounded-md border border-border px-3 py-1.5 font-medium text-foreground text-sm fine-hover:hover:bg-muted"
              onClick={() => setPct(0)}
              type="button"
            >
              Reset
            </button>
          </div>
        </section>

        <section className="space-y-3">
          <h2 className="font-semibold text-foreground text-lg tracking-tight">
            Indeterminate
          </h2>
          <p className="text-pretty text-muted-foreground text-sm">
            Use when the duration is unknown: the bar loops until the task
            finishes or you switch to a determinate value.
          </p>
          <HaloProgress value={null} />
        </section>
      </div>
    </main>
  )
}
`;export{e as default};