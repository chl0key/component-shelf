var e=`"use client";
// From Interaction Kit (https://github.com/armondschneider/interactionkit/blob/main/src/examples/button/ButtonExample.tsx), MIT. Copyright (c) 2026 Armond Schneider.
// Adapted for Chloe's component shelf: upstream example used as the demo; imports point at shelf folders.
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

import { ArrowRight } from "lucide-react";
import { useState } from "react";
import Button from "./ik-button";

export default function ButtonExample() {
  const [presses, setPresses] = useState(0);

  return (
    <div className="flex w-full flex-col items-center gap-5">
      <div className="flex flex-wrap items-end justify-center gap-5">
        <div className="flex flex-col items-center gap-3">
          <span className="text-[11px] text-neutral-400 dark:text-neutral-500">Primary</span>
          <Button onClick={() => setPresses((value) => value + 1)}>Continue <ArrowRight size={13} aria-hidden="true" /></Button>
        </div>
        <div className="flex flex-col items-center gap-3">
          <span className="text-[11px] text-neutral-400 dark:text-neutral-500">Loading</span>
          <Button loading>Continue <ArrowRight size={13} aria-hidden="true" /></Button>
        </div>
        <div className="flex flex-col items-center gap-3">
          <span className="text-[11px] text-neutral-400 dark:text-neutral-500">Disabled</span>
          <Button disabled>Unavailable</Button>
        </div>
      </div>
      <p role="status" className="m-0 h-4 text-[11px] text-neutral-400 dark:text-neutral-500">{presses > 0 ? \`Pressed \${presses} \${presses === 1 ? "time" : "times"}\` : ""}</p>
    </div>
  );
}
`;export{e as default};