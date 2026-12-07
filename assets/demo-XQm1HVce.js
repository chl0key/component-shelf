var e=`"use client";

// From SmoothUI (https://github.com/educlopez/smoothui/blob/main/apps/docs/examples/mac-terminal.tsx), MIT. Copyright (c) 2024 Eduardo Calvo.
// Adapted for Chloe's component shelf: this demo is SmoothUI's docs example for the component, imports pointed at this folder, registry/smooth-lib and sibling smooth-* folders, wrapped in .smooth-scope as the default export.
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

import type { TerminalLine } from "./smooth-mac-terminal";
import MacTerminal from "./smooth-mac-terminal";

const DEMO_LINES: TerminalLine[] = [
  { id: "1", text: "pnpm add @smoothui/mac-terminal", type: "command" },
  { id: "2", text: "Resolving dependencies...", type: "output" },
  {
    id: "3",
    text: "+ @smoothui/mac-terminal 1.0.0",
    type: "success",
  },
  { delay: 400, id: "4", text: "pnpm dev", type: "command" },
  {
    id: "5",
    text: "▲ Next.js ready in 412ms",
    type: "output",
  },
  {
    id: "6",
    text: "# hot reload is watching for changes",
    type: "comment",
  },
  {
    delay: 400,
    id: "7",
    text: "Error: cannot find module 'left-pad'",
    type: "error",
  },
  {
    id: "8",
    text: "✓ compiled successfully",
    type: "success",
  },
];

function MacTerminalDemo() {
  return (
    <div className="mx-auto w-full max-w-xl px-4 py-8">
      <MacTerminal
        lines={DEMO_LINES}
        loop
        title="~/smoothui"
        typingSpeed={26}
      />
    </div>
  );
}

export default function Demo() {
  return (
    <div className="smooth-scope flex w-full items-center justify-center">
      <MacTerminalDemo />
    </div>
  );
}
`;export{e as default};