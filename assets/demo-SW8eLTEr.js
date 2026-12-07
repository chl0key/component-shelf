var e=`"use client"

// From Cult UI (https://www.cult-ui.com/docs/components/typewriter), MIT. Copyright (c) 2023 Jordan-Gilliam.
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

import { ReactNode } from "react"

import { Typewriter } from "./cult-typewriter"

const texts = [
  "Testing 124",
  "Look at newcult.co",
  "and check gnow.io",
  "Sick af",
]

export default function TypewriterDemo() {
  return (
    <IosOgShellCard>
      <div className="mb-3 ml-auto rounded-2xl bg-blue-500 px-4 py-2 text-white">
        <div className="text-base-900 truncate text-sm font-semibold md:text-base">
          <Typewriter texts={texts} delay={1} baseText="Yo " />
        </div>
      </div>
    </IosOgShellCard>
  )
}

function IosOgShellCard({ children }: { children: ReactNode }) {
  return (
    <div className="shadow-inner-shadow mx-auto flex max-w-xs flex-col rounded-lg bg-neutral-900 px-px pb-px md:max-w-xl md:min-w-80">
      <div className="flex flex-col p-4 md:px-5">
        <div className="mb-2 text-sm text-neutral-500 md:text-neutral-500">
          iMessage
        </div>
        <div className="mb-3 text-xs text-neutral-500 md:text-sm">
          Today 11:29
        </div>
        <div className="mb-3 ml-auto rounded-2xl bg-blue-500 px-4 py-2 text-white">
          <span>Hey!</span>
        </div>
        <div className="mr-auto mb-3 rounded-2xl bg-neutral-700 px-4 py-2 text-white">
          <span>Whats up bretheren?!</span>
        </div>
        {children}
        <div className="mt-3 text-xs text-neutral-500 md:text-sm">
          Delivered
        </div>
      </div>
    </div>
  )
}
`;export{e as default};