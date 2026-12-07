var e=`"use client";
// From EasyUI (https://github.com/Surajmaurya1/easyui/blob/main/src/components/docs/detail/demos/items/butterfly.demo.tsx), MIT. Copyright (c) 2026 Suraj Maurya.
// Adapted for Chloe's component shelf: based on the upstream demo; imports point at files on this shelf, default-exported for the gallery.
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

import { Butterfly } from "./easy-butterfly";

export default function Demo() {
  return (
    <div className="flex w-full flex-col items-center justify-center gap-8 px-4 py-6 antialiased">
      <div className="w-full max-w-[380px]">
        <Butterfly />
        <p className="mt-3 text-center font-mono text-xs tracking-tight text-[var(--muted-foreground,#52525B)] dark:text-[var(--muted-foreground,#A1A1A6)]">
          Split medium · Hover or tap to startle
        </p>
      </div>

      <div className="grid w-full max-w-2xl grid-cols-1 gap-8 border-t border-[var(--border,#E4E4E7)] pt-8 sm:grid-cols-2 dark:border-[var(--border,#29292C)]">
        {(
          [
            ['lines', 'Vector Lines'],
            ['ascii', 'Live ASCII'],
          ] as const
        ).map(([variant, label]) => (
          <figure key={variant} className="m-0 flex flex-col items-center">
            <Butterfly variant={variant} behavior="flap" size={230} />
            <figcaption className="mt-2 text-center font-mono text-xs tracking-tight text-[var(--muted-foreground,#52525B)] dark:text-[var(--muted-foreground,#A1A1A6)]">
              {label}
            </figcaption>
          </figure>
        ))}
      </div>
    </div>
  );
}
`;export{e as default};