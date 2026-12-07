var e=`"use client"

// From Cult UI (https://www.cult-ui.com/docs/components/file-icons), MIT. Copyright (c) 2023 Jordan-Gilliam.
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

import {
  getIconForLanguageExtension,
  Icons,
} from "./cult-file-icons"

const iconKeys = Object.keys(Icons) as (keyof typeof Icons)[]

function IconsDemo() {
  return (
    <div className="flex flex-col gap-8">
      <div>
        <h3 className="text-sm font-medium text-muted-foreground mb-3">
          Icons
        </h3>
        <ul className="grid grid-cols-4 sm:grid-cols-6 gap-4">
          {iconKeys.map((key) => {
            const Icon = Icons[key]
            return (
              <li
                key={key}
                className="flex flex-col items-center gap-2 rounded-lg border bg-card p-3"
              >
                <Icon className="size-6 text-foreground" aria-hidden />
                <span className="text-xs text-muted-foreground">{key}</span>
              </li>
            )
          })}
        </ul>
      </div>
      <div>
        <h3 className="text-sm font-medium text-muted-foreground mb-3">
          getIconForLanguageExtension
        </h3>
        <ul className="flex flex-wrap gap-4">
          {(["json", "css", "ts"] as const).map((ext) => (
            <li
              key={ext}
              className="flex items-center gap-2 rounded-lg border bg-card px-3 py-2"
            >
              {getIconForLanguageExtension(ext)}
              <span className="text-sm text-muted-foreground">.{ext}</span>
            </li>
          ))}
        </ul>
      </div>
    </div>
  )
}

export default IconsDemo
`;export{e as default};