var e=`"use client"

// From Cult UI (https://www.cult-ui.com/docs/components/halo-input), MIT. Copyright (c) 2023 Jordan-Gilliam.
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

import { HaloInput, HaloTextarea } from "./cult-halo-input"

export default function HaloInputDemo() {
  const [name, setName] = useState("")
  const [note, setNote] = useState("")

  return (
    <main className="flex w-full flex-col items-center justify-center">
      <div className="w-full max-w-md space-y-8">
        <header className="space-y-2 text-center">
          <h2 className="font-semibold text-foreground text-lg tracking-tight">
            Animated input
          </h2>
          <p className="text-pretty text-muted-foreground text-sm">
            Single-line and multiline controls with the same frosted rim polish
            as the rest of the animated form set.
          </p>
        </header>
        <section className="space-y-3">
          <h3 className="font-medium text-foreground text-sm">Single line</h3>
          <HaloInput
            onChange={(e) => setName(e.target.value)}
            placeholder="Display name"
            value={name}
          />
          <p className="text-muted-foreground text-xs tabular-nums">
            Value length: {name.length}
          </p>
        </section>
        <section className="space-y-3">
          <h3 className="font-medium text-foreground text-sm">Multiline</h3>
          <HaloTextarea
            className="min-h-[120px]"
            onChange={(e) => setNote(e.target.value)}
            placeholder="Notes"
            value={note}
          />
          <p className="text-muted-foreground text-xs tabular-nums">
            {note.length} characters
          </p>
        </section>
      </div>
    </main>
  )
}
`;export{e as default};