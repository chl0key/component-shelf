var e=`"use client";

// From Cult UI (https://www.cult-ui.com/docs/components/border-beam-input), MIT. Copyright (c) 2023 Jordan-Gilliam.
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

import { useId } from "react"
import { Search } from "lucide-react"

import {
  BorderBeamInput,
  BorderBeamInputGroup,
  BorderBeamInputGroupAddon,
  BorderBeamInputGroupInput,
} from "./cult-border-beam-input"

export default function BorderBeamInputDemo() {
  const searchId = useId()

  return (
    <main className="flex w-full flex-col items-center justify-center">
      <div className="flex w-full max-w-3xl flex-col gap-10">
        <header className="space-y-2 text-center">
          <h2 className="font-semibold text-foreground text-xl tracking-tight">
            Border beam input
          </h2>
          <p className="text-pretty text-muted-foreground text-sm">
            <span className="text-foreground/90">BorderBeamInput</span> and{" "}
            <span className="text-foreground/90">BorderBeamInputGroup</span>{" "}
            default to{" "}
            <span className="text-foreground/90">
              beamSize=&quot;line&quot;
            </span>{" "}
            (bottom-travel glow). Use{" "}
            <span className="text-foreground/90">pill</span> on the group for a
            rounded search bar. Addons match{" "}
            <code className="rounded bg-muted px-1.5 py-0.5 font-mono text-foreground text-xs">
              InputGroup
            </code>{" "}
            composition.
          </p>
        </header>

        <section className="space-y-3">
          <h3 className="font-semibold text-foreground text-lg tracking-tight">
            Single input & pill group
          </h3>
          <div className="flex max-w-md flex-col gap-4">
            <BorderBeamInput placeholder="Single input, line beam…" />
            <BorderBeamInputGroup className="max-w-md" pill>
              <label className="sr-only" htmlFor={searchId}>
                Search
              </label>
              <BorderBeamInputGroupAddon aria-hidden>
                <Search className="size-4 text-muted-foreground" />
              </BorderBeamInputGroupAddon>
              <BorderBeamInputGroupInput
                id={searchId}
                placeholder="Search…"
                type="search"
              />
            </BorderBeamInputGroup>
          </div>
        </section>

        <section className="space-y-3">
          <h3 className="font-semibold text-foreground text-lg tracking-tight">
            Line beam (InputGroup)
          </h3>
          <p className="text-pretty text-muted-foreground text-sm">
            Same pattern as a compact toolbar search — icon + control inside{" "}
            <span className="text-foreground/90">BorderBeamInputGroup</span>.
          </p>
          <div className="pb-8">
            <BorderBeamInputGroup className="max-w-md" theme="auto">
              <label className="sr-only" htmlFor="border-beam-line-input-demo">
                Search
              </label>
              <BorderBeamInputGroupAddon aria-hidden>
                <Search className="size-4 text-muted-foreground" />
              </BorderBeamInputGroupAddon>
              <BorderBeamInputGroupInput
                id="border-beam-line-input-demo"
                placeholder="line beam (InputGroup)…"
                type="search"
              />
            </BorderBeamInputGroup>
          </div>
        </section>
      </div>
    </main>
  )
}
`;export{e as default};