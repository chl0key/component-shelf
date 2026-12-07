var e=`// From Looseleaf (https://kevintngo.github.io/looseleaf/#/components/sonner), MIT. Copyright (c) 2026 Looseleaf contributors.
// Adapted for Chloe's component shelf: combines the Looseleaf docs examples "Types" and "Positions, tape and pin"; imports point at shelf paths.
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

import { Button } from "../ll-button/ll-button"
import { Toaster, toast } from "./ll-sonner"

// Shelf note: built from Looseleaf's "Types" and "Positions, tape and pin" examples. The demo
// mounts its own Toaster inside the plate (the transform makes the box hold the fixed toasts).
const ID = "ll-sonner-demo"
const DECORATIONS = ["none", "tape", "pin"] as const

export default function Demo() {
  const [decoration, setDecoration] = React.useState<(typeof DECORATIONS)[number]>("tape")
  const t = { toasterId: ID }
  return (
    <div className="ll-scope relative flex h-[340px] w-[420px] max-w-full flex-col items-center gap-3 overflow-hidden rounded-xl p-5 [transform:translateZ(0)]">
      <div className="flex flex-wrap items-center justify-center gap-2">
        <Button variant="outline" size="sm" onClick={() => toast("Event created", { ...t, description: "Saturday, 10:00 am" })}>
          Default
        </Button>
        <Button variant="outline" size="sm" onClick={() => toast.success("Notebook saved", { ...t, description: "All 48 pages are safe." })}>
          Success
        </Button>
        <Button variant="outline" size="sm" onClick={() => toast.error("Could not sync", { ...t, description: "You are offline. We will try again." })}>
          Error
        </Button>
        <Button variant="outline" size="sm" onClick={() => toast.warning("Storage almost full", { ...t, description: "92% of your 1 GB is used." })}>
          Warning
        </Button>
        <Button variant="outline" size="sm" onClick={() => toast.info("A new version is ready", { ...t })}>
          Info
        </Button>
      </div>
      <div className="flex flex-wrap justify-center gap-2" role="group" aria-label="Decoration">
        {DECORATIONS.map((d) => (
          <Button key={d} size="sm" variant={d === decoration ? "secondary" : "outline"} aria-pressed={d === decoration} onClick={() => setDecoration(d)}>
            {d}
          </Button>
        ))}
      </div>
      <Toaster id={ID} position="bottom-center" decoration={decoration} closeButton offset={16} />
    </div>
  )
}
`;export{e as default};