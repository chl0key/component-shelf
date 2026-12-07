var e=`"use client";

// From Cult UI (https://www.cult-ui.com/docs/components/border-beam-card), MIT. Copyright (c) 2023 Jordan-Gilliam.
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

import { useId, useState } from "react"

import {
  BorderBeamCard,
  BorderBeamCardContent,
  BorderBeamCardDescription,
  BorderBeamCardHeader,
  BorderBeamCardTitle,
} from "./cult-border-beam-card"

export default function BorderBeamCardDemo() {
  const [strength, setStrength] = useState(1)
  const [active, setActive] = useState(true)
  const strengthId = useId()
  const activeId = useId()

  return (
    <main className="flex w-full flex-col items-center justify-center">
      <div className="flex w-full max-w-3xl flex-col gap-14">
        <header className="space-y-2 text-center">
          <h2 className="font-semibold text-foreground text-xl tracking-tight">
            Border beam card
          </h2>
          <p className="text-pretty text-muted-foreground text-sm">
            <span className="text-foreground/90">BorderBeamCard</span> wraps{" "}
            <code className="rounded bg-muted px-1.5 py-0.5 font-mono text-foreground text-xs">
              Card
            </code>{" "}
            with the same header / content slots. Effect layers use{" "}
            <span className="text-foreground/90">pointer-events: none</span>.
          </p>
        </header>

        <section className="space-y-3">
          <h3 className="font-semibold text-foreground text-lg tracking-tight">
            Composable card
          </h3>
          <p className="text-pretty text-muted-foreground text-sm">
            Same slots as <span className="text-foreground/90">Card</span> —
            header, title, description, content.
          </p>
          <BorderBeamCard>
            <BorderBeamCardHeader>
              <BorderBeamCardTitle>Border beam card</BorderBeamCardTitle>
              <BorderBeamCardDescription>
                Uses <span className="text-foreground/90">Card</span> layout
                tokens; <span className="text-foreground/90">beamSize</span>{" "}
                controls the glow preset,{" "}
                <span className="text-foreground/90">size</span> matches card
                density (<span className="text-foreground/90">sm</span> /
                default).
              </BorderBeamCardDescription>
            </BorderBeamCardHeader>
            <BorderBeamCardContent>
              <p className="text-foreground/90 text-xs/relaxed">
                Body content sits in{" "}
                <span className="font-mono text-[0.8rem]">CardContent</span>,
                with padding aligned to the root{" "}
                <span className="font-mono text-[0.8rem]">size</span>.
              </p>
            </BorderBeamCardContent>
          </BorderBeamCard>
        </section>

        <section className="space-y-3">
          <h3 className="font-semibold text-foreground text-lg tracking-tight">
            Color variants
          </h3>
          <div className="grid gap-4 sm:grid-cols-2">
            <BorderBeamCard colorVariant="colorful" theme="auto">
              <BorderBeamCardContent className="pt-0">
                <p className="font-medium text-foreground text-sm">colorful</p>
              </BorderBeamCardContent>
            </BorderBeamCard>
            <BorderBeamCard colorVariant="mono" staticColors theme="auto">
              <BorderBeamCardContent className="pt-0">
                <p className="font-medium text-foreground text-sm">mono</p>
              </BorderBeamCardContent>
            </BorderBeamCard>
            <BorderBeamCard colorVariant="ocean" theme="auto">
              <BorderBeamCardContent className="pt-0">
                <p className="font-medium text-foreground text-sm">ocean</p>
              </BorderBeamCardContent>
            </BorderBeamCard>
            <BorderBeamCard colorVariant="sunset" theme="auto">
              <BorderBeamCardContent className="pt-0">
                <p className="font-medium text-foreground text-sm">sunset</p>
              </BorderBeamCardContent>
            </BorderBeamCard>
          </div>
        </section>
      </div>
    </main>
  )
}
`;export{e as default};